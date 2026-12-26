# FinTrack

A personal finance tool that analyses bank and UPI transactions, flags unusual spending, suggests a budget and answers money questions in a chat.

Built for the MumbaiHacks 2025 agentic AI hackathon.

## What it does

**Spending analysis** (`hello/`)
- Reads transactions from a CSV file that you upload.
- Shows income, expenses, savings rate and top spending categories.
- Flags unusual expenses with an Isolation Forest model and groups categories by spend with K-Means.
- Suggests a monthly budget, savings actions and a savings goal.

**Finance chat** (`FinChat/`)
- Answers money questions through an Express API that calls Groq, and tries other models if one fails.

**Mutual funds** (`mutual-funds-ui/`)
- Browses a sample list of funds and projects SIP returns with a calculator.

**Landing page** (`fincoach/`)
- Introduces the product and links to the three apps.

## Built with

Python, Streamlit, pandas, scikit-learn, Plotly, Node.js, Express, Groq, React, TypeScript, Vite, Tailwind CSS

## Run it locally

You need Python, Node.js and a [Groq API key](https://console.groq.com/keys) for the chat.

```bash
git clone https://github.com/roshanraundal15/mumbai_hacks.git
cd mumbai_hacks
```

Spending analysis, on `http://localhost:8501`:

```bash
cd hello
pip install -r requirements.txt
streamlit run app.py
```

Mutual funds, on `http://localhost:5174`:

```bash
cd mutual-funds-ui
npm install
npm run dev
```

Finance chat. Start the backend first, because the chat page expects it on port 5173. Vite then prints the address of the chat page.

```bash
cd FinChat/backend
npm install
echo "GROQ_API_KEY=your_key" > .env
npm start

# in another terminal
cd FinChat/frontend
npm install
npm run dev
```

Landing page, on `http://localhost:8080`:

```bash
cd fincoach
npm install
npm run dev
```

## CSV format

The analysis needs the columns `Date`, `Amount`, `Category` and `Transaction_Type` (credit or debit). It also reads `Reason` and `Time` if they are present. For example:

```csv
Date,Amount,Category,Reason,Transaction_Type
01/11/2025,60000,Income,Salary,Credit
03/11/2025,850,Food & Groceries,Weekly shop,Debit
```

## Known gaps

- `hello/sample_data.csv` is empty, so the app's sample data button does not work yet.
- Transactions come from a CSV upload. This repository has no database, user accounts or PDF import.
- Fund details are sample data, and the calculator assumes a 12% yearly return. This is not financial advice.
