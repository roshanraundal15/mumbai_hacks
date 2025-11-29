# model_handler.py
import pandas as pd
import numpy as np
import pickle
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.ensemble import IsolationForest
from sklearn.linear_model import LinearRegression
import warnings
warnings.filterwarnings('ignore')

class FinancialCoachAnalyzer:
    def __init__(self, df: pd.DataFrame):
        """Initialize with a dataframe (raw transactions)."""
        self.raw_df = df.copy()
        # placeholders for outputs used by app.py
        self.income_mean = 0
        self.current_monthly_expense = 0
        self.current_monthly_saving = 0
        self.savings_rate = 0
        self.total_possible_savings = 0
        self.savings_gap = 0
        self.category_analysis = {}
        self.budget_plan = {}
        self.recommendations = []
        self.personality = {}
        self.user_profile = "N/A"
        self.peak_spending_day = "N/A"
        self.late_night_count = 0
        self.income_type = "Unknown"
        self.total_proposed_budget = 0
        self.total_savings_amount = 0
        self.new_monthly_saving = 0
        # internal models
        self.scaler = None
        self.scaler_clust = None
        self.kmeans = None
        self.anomaly_model = None
        self.category_cluster = None
        # process
        self._preprocess()
    
    def _preprocess(self):
        df = self.raw_df.copy()
        # required columns: Date, Amount, Category, Reason, Transaction_Type
        # make robust parsing
        if 'Date' in df.columns:
            df['Date'] = pd.to_datetime(df['Date'], dayfirst=True, errors='coerce')
        if 'Amount' in df.columns:
            df['Amount'] = pd.to_numeric(df['Amount'], errors='coerce').abs()
        # drop invalid rows
        df.dropna(subset=['Date', 'Amount', 'Category', 'Transaction_Type'], inplace=True)
        # set cleaned df
        self.df = df
        # add derived fields
        self.df['Month'] = self.df['Date'].dt.to_period('M')
        self.df['Week'] = self.df['Date'].dt.isocalendar().week
        # Separate income/expense
        self.income_df = self.df[self.df['Transaction_Type'].str.lower().str.contains('credit', na=False)]
        self.expense_df = self.df[self.df['Transaction_Type'].str.lower().str.contains('debit', na=False)]
    
    def run_full_analysis(self):
        """Run the whole pipeline (behavior, anomalies, clusters, recommendations)."""
        # Monthly summaries
        monthly_income = self.income_df.groupby('Month')['Amount'].sum()
        monthly_expense = self.expense_df.groupby('Month')['Amount'].sum()
        self.monthly_income = monthly_income
        self.monthly_expense = monthly_expense

        # Behavior stats
        self.income_mean = float(monthly_income.mean() if not monthly_income.empty else 0)
        income_std = float(monthly_income.std() if not monthly_income.empty else 0)
        self.income_variance = income_std / self.income_mean if self.income_mean else 0
        self.total_income = float(self.income_df['Amount'].sum())
        self.total_expense = float(self.expense_df['Amount'].sum())
        self.net_savings = self.total_income - self.total_expense
        self.savings_rate = float((self.net_savings / self.total_income) * 100) if self.total_income else 0

        # Current month numbers (most recent month in data)
        if not self.monthly_expense.empty:
            last_month = sorted(self.monthly_expense.index)[-1]
            self.current_monthly_expense = float(self.monthly_expense.loc[last_month])
        else:
            self.current_monthly_expense = 0.0
        # current savings approx
        self.current_monthly_saving = max(0.0, self.income_mean - self.current_monthly_expense)

        # Anomaly detection (overspending)
        if not self.expense_df.empty:
            df_e = self.expense_df.copy()
            df_e['Category_Code'] = pd.factorize(df_e['Category'])[0]
            X_anom = df_e[['Amount', 'Category_Code']].fillna(0).to_numpy()
            self.scaler = StandardScaler()
            X_scaled = self.scaler.fit_transform(X_anom)
            self.anomaly_model = IsolationForest(contamination=0.05, random_state=42)
            preds = self.anomaly_model.fit_predict(X_scaled)
            df_e['Anomaly'] = preds
            self.expense_df = df_e
            self.overspending = df_e[df_e['Anomaly'] == -1]
        else:
            self.overspending = pd.DataFrame(columns=self.expense_df.columns)

        # Clustering by category spend
        if not self.expense_df.empty:
            cat_spend = self.expense_df.groupby('Category')['Amount'].sum().reset_index()
            X_clust = cat_spend[['Amount']].values
            self.scaler_clust = StandardScaler()
            X_clust_scaled = self.scaler_clust.fit_transform(X_clust)
            n_clusters = min(3, len(cat_spend)) if len(cat_spend) > 0 else 1
            self.kmeans = KMeans(n_clusters=n_clusters, random_state=42).fit(X_clust_scaled)
            cat_spend['Cluster'] = self.kmeans.labels_
            self.category_cluster = cat_spend
        else:
            self.category_cluster = pd.DataFrame(columns=['Category','Amount','Cluster'])

        # Category analysis (monthly avg per category)
        cat_monthly = self.expense_df.groupby(['Category', 'Month'])['Amount'].sum().reset_index()
        cat_avg = cat_monthly.groupby('Category')['Amount'].mean().to_dict()
        # keep dict with more info
        self.category_analysis = {cat: {'monthly_avg': float(cat_avg.get(cat,0)), 'total': float(self.expense_df[self.expense_df['Category']==cat]['Amount'].sum())} for cat in set(self.expense_df['Category'].unique())}

        # Basic personality heuristics (very simple)
        self.personality = {
            'foodie': int(self.category_analysis.get('Food & Groceries', {}).get('monthly_avg',0) > (self.total_expense*0.2)),
            'fashion_enthusiast': int(self.category_analysis.get('Clothing & Apparel', {}).get('monthly_avg',0) > (self.total_expense*0.1)),
            'traveler': int(self.category_analysis.get('Travel & Vehicles', {}).get('monthly_avg',0) > (self.total_expense*0.15)),
            'entertainment_lover': int(self.category_analysis.get('Entertainment', {}).get('monthly_avg',0) > (self.total_expense*0.05)),
            'homebody': int(self.category_analysis.get('Household Items', {}).get('monthly_avg',0) > (self.total_expense*0.1))
        }
        self.user_profile = "Balanced"
        # Peak spending day and late night orders (if Time column present)
        try:
            self.peak_spending_day = str(self.df.groupby(self.df['Date'].dt.day_name())['Amount'].sum().idxmax())
        except Exception:
            self.peak_spending_day = "Unknown"
        if 'Time' in self.df.columns:
            # late-night orders approx after 22:00
            try:
                self.df['Hour'] = pd.to_datetime(self.df['Time'], errors='coerce').dt.hour
                self.late_night_count = int(self.df[self.df['Hour']>=22].shape[0])
            except Exception:
                self.late_night_count = 0
        else:
            self.late_night_count = 0

        # Income type
        self.income_type = "Salary" if 'Salary' in ' '.join(self.income_df.get('Reason', '').astype(str).values) else "Mixed"

        # Generate recommendations
        self.recommendations = []
        # Food overspend example
        food_total = self.category_analysis.get('Food & Groceries', {}).get('monthly_avg', 0)
        if food_total and (food_total / max(1,self.current_monthly_expense)) > 0.25:
            self.recommendations.append({'category':'Food & Groceries', 'action':'Cut down on dining out; prefer home-cooked meals', 'savings': int(food_total*0.2), 'priority':'HIGH'})
        # low savings
        if self.savings_rate < 20:
            self.recommendations.append({'category':'Savings', 'note':'Savings below 20% of income. Reduce discretionary spends.', 'savings': int(self.net_savings*0.2 if self.net_savings>0 else 0), 'priority':'MEDIUM'})
        # add overspending alerts
        for _, row in self.overspending.iterrows():
            self.recommendations.append({'category': row['Category'], 'action': f'Overspending detected on {row["Date"].strftime("%d/%m/%Y")}', 'savings': int(row['Amount']*0.5), 'priority':'HIGH'})

        # budget plan: propose simple 10% cut across discretionary categories
        budget_plan = {}
        total_proposed = 0
        for cat, info in self.category_analysis.items():
            current = info['monthly_avg']
            # propose 10% cut for non-essential categories
            proposed = float(max(0, current * 0.9))
            budget_plan[cat] = proposed
            total_proposed += proposed
        self.budget_plan = budget_plan
        self.total_proposed_budget = total_proposed
        self.total_savings_amount = sum((self.category_analysis[cat]['monthly_avg'] - val) for cat,val in budget_plan.items())
        self.new_monthly_saving = self.current_monthly_saving + self.total_savings_amount
        # total possible savings = current monthly saving + potential savings
        self.total_possible_savings = self.current_monthly_saving + self.total_savings_amount
        self.savings_gap = max(0, (self.total_possible_savings - 0))

    # small helper methods used by the streamlit app
    def get_ai_recommended_goal(self):
        # suggest 6 months saving equal to 20% of monthly income * 6
        return max(1000, int(self.income_mean * 0.2 * 6))

    def set_goal(self, amount, months):
        # store goal and compute new plan (simple)
        self.goal_amount = amount
        self.goal_months = months
        self.monthly_target = amount / months

    def run_and_save_model(self, path='fin_coach_model.pkl'):
        model = {
            'scaler': self.scaler,
            'scaler_clust': self.scaler_clust,
            'kmeans': self.kmeans,
            'anomaly_model': self.anomaly_model,
            'category_cluster': self.category_cluster,
            'recommendations': self.recommendations,
            'behavior_score': {
                'income_variance': getattr(self, 'income_variance', 0),
                'savings_rate': self.savings_rate,
                'total_income': self.total_income,
                'total_expense': self.total_expense
            }
        }
        with open(path, 'wb') as f:
            pickle.dump(model, f)
        return path
