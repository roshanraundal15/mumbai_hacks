import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from datetime import datetime
import os
import pickle
from model_handler import FinancialCoachAnalyzer
import warnings
warnings.filterwarnings('ignore')

# Page config
st.set_page_config(
    page_title="Agentic Financial Coach AI",
    page_icon="💰",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
<style>
    .main-header {
        font-size: 3rem !important;
        font-weight: 800 !important;
        color: #1f77b4 !important;
        text-align: center;
        margin-bottom: 2rem !important;
    }
    .metric-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 1rem;
        border-radius: 10px;
        color: white;
    }
    .stMetric > label {
        color: white !important;
        font-size: 1.2rem !important;
    }
</style>
""", unsafe_allow_html=True)

# Initialize session state
if 'analyzer' not in st.session_state:
    st.session_state.analyzer = None
if 'analysis_complete' not in st.session_state:
    st.session_state.analysis_complete = False

# Header
st.markdown('<h1 class="main-header">🤖 Agentic Financial Coach AI</h1>', unsafe_allow_html=True)
st.markdown("**Your personal AI financial therapist that respects your lifestyle**")

# Sidebar
st.sidebar.title("📁 Upload Transactions")
st.sidebar.markdown("**Expected CSV columns:**")
st.sidebar.markdown("- Date (DD/MM/YYYY or YYYY-MM-DD)")
st.sidebar.markdown("- Time (HH:MM)")
st.sidebar.markdown("- Payment_Mode")
st.sidebar.markdown("- Transaction_Type (Credit/Debit)")
st.sidebar.markdown("- Reason")
st.sidebar.markdown("- Category")
st.sidebar.markdown("- Amount")

# File uploader
uploaded_file = st.sidebar.file_uploader(
    "Choose CSV file", 
    type=['csv'],
    help="Upload your bank statement CSV"
)

# Sample data button
if st.sidebar.button("📋 Use Sample Data (Demo)"):
    uploaded_file = "sample_data.csv"

if uploaded_file is not None:
    # Read and process file
    try:
        if isinstance(uploaded_file, str):
            df = pd.read_csv(uploaded_file)
        else:
            df = pd.read_csv(uploaded_file)
        
        st.session_state.df = df
        st.sidebar.success(f"✅ Loaded {len(df):,} transactions")
        
        # Initialize analyzer
        if st.session_state.analyzer is None:
            with st.spinner("🧠 Analyzing your financial personality..."):
                st.session_state.analyzer = FinancialCoachAnalyzer(df)
                st.session_state.analyzer.run_full_analysis()
                st.session_state.analysis_complete = True
        
        st.sidebar.success("🎯 Analysis Complete!")
        
    except Exception as e:
        st.error(f"❌ Error processing file: {str(e)}")
        st.info("Please check CSV format and try again.")

# Main content
if st.session_state.analysis_complete and st.session_state.analyzer:
    
    analyzer = st.session_state.analyzer
    
    # Goal setting
    col1, col2 = st.columns([1, 2])
    
    with col1:
        st.markdown("### 🎯 Set Your Goal")
        
        goal_type = st.radio(
            "Choose goal type:",
            ["Save specific amount", "Save % of income", "Use AI recommendation"],
            key="goal_type"
        )
        
        if goal_type == "Save specific amount":
            target_amount = st.number_input("Target savings (₹)", min_value=1000, value=90000, step=1000)
            months = st.number_input("In how many months?", min_value=1, max_value=24, value=6)
        elif goal_type == "Save % of income":
            percentage = st.slider("Percentage of income", 10, 60, 30)
            months = st.number_input("Track for how many months?", min_value=1, max_value=24, value=6)
            target_amount = analyzer.income_mean * (percentage/100) * months
        else:
            target_amount = analyzer.get_ai_recommended_goal()
            months = 6
        
        monthly_target = target_amount / months
        
        if st.button("🚀 Generate Personalized Plan", type="primary"):
            analyzer.set_goal(target_amount, months)
            st.session_state.goal_set = True
    
    with col2:
        st.markdown("### 📊 Quick Stats")
        col_a, col_b, col_c, col_d = st.columns(4)
        
        with col_a:
            st.metric("💰 Monthly Income", f"₹{analyzer.income_mean:,.0f}")
        with col_b:
            st.metric("💸 Monthly Expenses", f"₹{analyzer.current_monthly_expense:,.0f}")
        with col_c:
            st.metric("🏦 Current Savings", f"₹{analyzer.current_monthly_saving:,.0f}")
        with col_d:
            st.metric("📈 Savings Rate", f"{analyzer.savings_rate:.1f}%")
    
    # Analysis Tabs
    if st.session_state.get('goal_set', False):
        tab1, tab2, tab3, tab4 = st.tabs(["📊 Dashboard", "👤 Personality", "💡 Recommendations", "📋 Budget Plan"])
        
        with tab1:
            # KPI Cards
            col1, col2, col3 = st.columns(3)
            with col1:
                st.markdown('<div class="metric-card">', unsafe_allow_html=True)
                st.metric("🎯 Monthly Target", f"₹{monthly_target:,.0f}")
                st.markdown('</div>', unsafe_allow_html=True)
            with col2:
                st.markdown('<div class="metric-card">', unsafe_allow_html=True)
                st.metric("✅ Achievable", f"₹{analyzer.total_possible_savings:,.0f}", f"₹{analyzer.savings_gap:,.0f}")
                st.markdown('</div>', unsafe_allow_html=True)
            with col3:
                st.markdown('<div class="metric-card">', unsafe_allow_html=True)
                st.metric("⏰ Timeline", f"{months} months")
                st.markdown('</div>', unsafe_allow_html=True)
            
            # Charts
            col1, col2 = st.columns(2)
            with col1:
                fig1 = px.pie(
                    values=list(analyzer.category_analysis.values())[:5],
                    names=list(analyzer.category_analysis.keys())[:5],
                    title="Top Spending Categories"
                )
                st.plotly_chart(fig1, use_container_width=True)
            
            with col2:
                fig2 = px.bar(
                    x=list(analyzer.budget_plan.keys()),
                    y=list(analyzer.budget_plan.values()),
                    title="Proposed Monthly Budget",
                    color=list(analyzer.budget_plan.values())
                )
                st.plotly_chart(fig2, use_container_width=True)
        
        with tab2:
            st.markdown("### 🧠 Your Financial Personality")
            
            col1, col2 = st.columns(2)
            with col1:
                st.markdown(f"**Foodie Level:** {analyzer.personality['foodie']}")
                st.markdown(f"**Fashion:** {analyzer.personality['fashion_enthusiast']}")
                st.markdown(f"**Traveler:** {analyzer.personality['traveler']}")
            
            with col2:
                st.markdown(f"**Entertainment:** {analyzer.personality['entertainment_lover']}")
                st.markdown(f"**Lifestyle:** {analyzer.personality['homebody']}")
                st.markdown(f"**Profile:** {analyzer.user_profile}")
            
            st.markdown("### 📅 Behavioral Patterns")
            st.markdown(f"- **Peak spending:** {analyzer.peak_spending_day}")
            st.markdown(f"- **Late-night orders:** {analyzer.late_night_count}")
            st.markdown(f"- **Income type:** {analyzer.income_type}")
        
        with tab3:
            st.markdown("### 💡 Smart Recommendations")
            
            st.markdown("**🟢 Flexible Spending (High Impact)**")
            for rec in analyzer.recommendations[:5]:
                if rec['priority'] == 'HIGH':
                    st.success(f"**{rec['category']}**: {rec['action']} (Save ₹{rec['savings']:,.0f})")
            
            st.markdown("**🟡 Identity-Based (Gentle)**")
            for rec in analyzer.recommendations[5:]:
                if rec['priority'] == 'MEDIUM':
                    st.info(f"**{rec['category']}**: {rec['note']} (Save ₹{rec['savings']:,.0f})")
        
        with tab4:
            st.markdown("### 📋 Your Personalized Budget")
            
            budget_df = pd.DataFrame([
                {
                    'Category': cat,
                    'Current': analyzer.category_analysis[cat]['monthly_avg'],
                    'Proposed': analyzer.budget_plan[cat],
                    'Savings': analyzer.category_analysis[cat]['monthly_avg'] - analyzer.budget_plan[cat]
                }
                for cat in analyzer.budget_plan.keys()
            ])
            
            st.dataframe(budget_df, use_container_width=True)
            
            col1, col2, col3 = st.columns(3)
            with col1:
                st.metric("Total Current", f"₹{analyzer.current_monthly_expense:,.0f}")
            with col2:
                st.metric("Total Proposed", f"₹{analyzer.total_proposed_budget:,.0f}", delta=f"-₹{analyzer.total_savings_amount:,.0f}")
            with col3:
                st.metric("New Savings", f"₹{analyzer.new_monthly_saving:,.0f}")

else:
    st.info("👆 **Please upload your CSV file** in the sidebar to start analysis")
    st.markdown("### 📋 Expected CSV Format")
    st.markdown("""
    ```
    Date,Time,Payment_Mode,Transaction_Type,Reason,Category,Amount
    01/01/2025,10:30,UPI,Credit,Salary,Income,40000
    01/01/2025,12:15,UPI,Debit,Lunch,Food & Groceries,250
    ```
    """)

# Footer
st.markdown("---")
st.markdown("*Powered by Agentic Financial Coaching AI v2.0*")
