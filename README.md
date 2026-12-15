<div align="center">

# 💰 DhanTrax — Personal Finance & Expense Tracker

**Track Your Wealth, Master Your Dhan.**

A modern, multi-page personal finance and expense tracking web application built from scratch using **Vanilla JavaScript (ES6 Modules), HTML5, CSS3, and Chart.js**—featuring interactive analytics, category budgets, savings goals, 12-month dynamic demo seeding, and one-click CSV data export.

[![Live Demo](https://img.shields.io/badge/Live_Demo-dhantrax.vercel.app-681d1d?style=for-the-badge&logo=vercel&logoColor=white)](https://dhantrax.vercel.app)
[![Version](https://img.shields.io/badge/Version-1.0.0-2e7d32?style=for-the-badge)](https://github.com/Darshil224/Dhantrax)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+_Modules-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Charts-Chart.js-ff6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)

[View Live App](https://dhantrax.vercel.app) · [Report Bug](https://github.com/Darshil224/Dhantrax/issues) · [Request Feature](https://github.com/Darshil224/Dhantrax/issues) · [Contact Me](mailto:darshilchitranshi2204@gmail.com?subject=DhanTrax%20Feedback)

</div>

---

## 📖 Overview

**DhanTrax** is a personal finance tracking application engineered to demonstrate modular frontend architecture, client-side state management, and data visualization **without relying on external frontend frameworks**. To give visitors an immediate, realistic experience on first launch, DhanTrax automatically seeds **60 transactions spanning the past 12 months** (anchored dynamically via Day.js), along with category budgets and savings goals—while providing a confirmation-guarded **Clear Data** utility so genuine users can wipe the sample dataset and track their own finances from `$0.00`.

---

## ✨ Key Features (v1.0)

### 📊 Interactive Dashboard

- **Real-Time KPI Summary Cards:** Displays Total Balance, Current Month Income, Current Month Expenses, and Savings Rate with month-over-month percentage change indicators.
- **Spending by Category (Doughnut Chart):** Interactive visual breakdown of current-month expenses across categories (_Housing, Bills, Food, Transportation, Shopping, Entertainment_).
- **Monthly Overview (Bar Chart):** 6-month side-by-side comparison of Income vs. Expenses powered by **Chart.js**.
- **Recent Transactions Feed:** Displays the latest 5 transactions sorted chronologically with category icons and color-coded amounts.

### 💸 Full Transaction Management

- **Complete CRUD Operations:** Add, edit, and delete income or expense records with client-side form validation and automatic timestamp handling.
- **Multi-Criteria Filtering:** Filter transactions dynamically by **Type** (Income / Expense), **Category**, and **Month**.
- **Chronological Sorting:** Automatically sorts entries by transaction date and creation order.

### 🎯 Category Budgets

- **Monthly Spending Limits:** Create, update, and track monthly budgets per expense category.
- **Visual Progress Indicators:** Real-time utilization bars showing spent amount, remaining budget, and overspending status.

### 📈 Financial Reports & Analytics

- **Multi-Month Trend Analysis:** Detailed comparison of income, expenses, and net savings across months.
- **Top Monthly Expenses & Category Breakdown:** Highlights highest-spend categories and largest individual transactions to surface spending patterns.

### 🏦 Savings Goals

- **Goal Tracking:** Create custom savings targets (e.g., _Emergency Fund, Laptop Upgrade, Vacation_) with target amounts, saved balances, and target dates.
- **Progress Visualization:** Track percentage completion and record incremental contributions directly from the interface.

### 🛠️ Data Portability & User Onboarding Utilities

- **Smart First-Visit Demo Seeding:** Automatically populates 12 months of realistic sample records when `localStorage` is uninitialized (`null`), while preserving intentional empty states (`[]`).
- **Export Data (CSV):** One-click export of all transaction records into a downloadable `.csv` file.
- **Clear Data (Fresh Start):** Confirmation-guarded reset utility available in the sidebar across all pages so real users can start from a clean slate.

---

## 📸 Screenshots

### 1. Dashboard Overview

|                KPI Cards & Analytics                 |             Recent Transactions & Trends             |
| :--------------------------------------------------: | :--------------------------------------------------: |
| ![Dashboard Overview 1](screenshots/dashboard-1.png) | ![Dashboard Overview 2](screenshots/dashboard-2.png) |

### 2. Transactions & Filtering

![Transactions Ledger & Filters](screenshots/transactions-1.png)

### 3. Budgets & Spending Limits

|           Budget Allocation & Progress           |                Budget Status Guide                 |
| :----------------------------------------------: | :------------------------------------------------: |
| ![Budgets Overview 1](screenshots/budgets-1.png) | ![Budgets Status Guide](screenshots/budgets-2.png) |

### 4. Reports & Analytics

|          Income vs. Expenses Breakdown           |             Monthly Spending Trends              |       Top 5 Expenses & Category Breakdown        |
| :----------------------------------------------: | :----------------------------------------------: | :----------------------------------------------: |
| ![Reports Overview 1](screenshots/reports-1.png) | ![Reports Overview 2](screenshots/reports-2.png) | ![Reports Overview 3](screenshots/reports-3.png) |

### 5. Savings Goals

|               Active Savings Targets                |                       Goal Status Guide                       |
| :-------------------------------------------------: | :-----------------------------------------------------------: |
| ![Savings Goals 1](screenshots/savings-goals-1.png) | ![Savings Goal Status Guide](screenshots/savings-goals-2.png) |

---

## 🛠️ Tech Stack

| Layer                     | Technologies Used                                                    |
| :------------------------ | :------------------------------------------------------------------- |
| **Markup & Styling**      | HTML5, CSS3 (Modular component stylesheets, Flexbox & CSS Grid)      |
| **Application Logic**     | Vanilla JavaScript (ES6+ Modules, DOM APIs, State Management)        |
| **Data Visualization**    | Chart.js (Doughnut & Comparative Bar Charts)                         |
| **Date & Time Utilities** | Day.js (Relative 12-month seeding, date formatting, month filtering) |
| **Client Persistence**    | Browser `localStorage` API + CSV Blob Export                         |
| **Icons & Typography**    | Font Awesome, Google Fonts (Roboto)                                  |
| **Deployment & CI/CD**    | Vercel (Static Edge Hosting, `vercel.json` routing, GitHub CI/CD)    |

---

## 📂 Project Structure

```text
Dhantrax/
├── dashboard.html           # Main overview page (KPIs, charts, recent activity)
├── transactions.html        # Full transaction ledger with CRUD & filters
├── budgets.html             # Category budget allocation & progress tracking
├── reports.html             # Monthly financial reports & top expense analytics
├── savings-goals.html       # Savings targets & contribution tracking
├── vercel.json              # Root rewrite rule (/ -> /dashboard.html)
│
├── scripts/                 # Page-level controllers & Chart.js rendering
│   ├── dashboard.js
│   ├── transactions.js
│   ├── budgets.js
│   ├── reports.js
│   └── savings.js
│
├── data/                    # State modules, localStorage sync & demo seeding
│   ├── transactionsData.js
│   ├── budgetsData.js
│   ├── savingsData.js
│   └── categoryIcons.js
│
├── utils/                   # Shared helper utilities
│   ├── money.js             # Currency formatting & calculation helpers
│   └── export.js            # CSV export & Clear Data reset handlers
│
├── styles/                  # Modular page & component CSS
│   ├── general.css
│   ├── sidebar.css
│   ├── dashboard.css
│   ├── transactions.css
│   ├── budgets.css
│   ├── reports.css
│   └── savings.css
│
├── icons/                   # Custom SVG assets
└── screenshots/             # README preview images
```

---

## 🧠 Concepts Demonstrated

- **Modular JavaScript Architecture:** Clean separation of concerns across `data/` (state & persistence), `scripts/` (DOM rendering & Chart.js), and `utils/` (reusable formatting, CSV generation, and reset handlers).
- **State Persistence & Edge-Case Handling:** Distinguishing between first-time visitors (`null` in `localStorage`) and genuine users who cleared their records (`[]`) to prevent unwanted demo data re-seeding.
- **Dynamic Data Aggregation:** Computing monthly income, expenses, savings rates, category totals, and month-over-month deltas dynamically from raw transaction arrays.
- **Responsive Component Styling:** Dedicated CSS modules per view with a shared navigation sidebar and utility controls.

---

## 🚀 Getting Started Locally

### Prerequisites

- Any modern web browser (Chrome, Edge, Brave, Firefox)
- A local HTTP server (e.g., **VS Code Live Server** or Python `http.server`) — _required because ES6 Modules (`type="module"`) must be served over `http://` or `https://` rather than `file://`._

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Darshil224/Dhantrax.git
   cd Dhantrax
   ```
2. **Launch with a local server**
   - **Option A (VS Code Live Server):** Right-click `dashboard.html` → **Open with Live Server**.
   - **Option B (Python):**
     ```bash
     python -m http.server 5500
     ```
     Then open `http://localhost:5500/dashboard.html` in your browser.

---

## 🗺️ Product Roadmap

| Phase    | Milestone                                  | Architecture & Key Deliverables                                                                                                                                                                    |                                       Status                                       |
| :------- | :----------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------: |
| **v1.0** | **Core Finance Suite & Production Launch** | Multi-page dashboard, full CRUD transactions, category budgets, financial reports, savings goals, Chart.js analytics, 12-month dynamic seeding, CSV export, data reset, and Vercel edge deployment |    ![Shipped](https://img.shields.io/badge/Live-v1.0-2e7d32?style=flat-square)     |
| **v2.0** | **Cloud Sync & Authentication (BaaS)**     | User authentication (Email & OAuth), multi-device PostgreSQL database via **Supabase**, real-time sync, and Row-Level Security (RLS) policies                                                      | ![In Progress](https://img.shields.io/badge/Up_Next-v2.0-1565c0?style=flat-square) |
| **v3.0** | **Smart Statement Parsing & Custom API**   | Dedicated backend server (**Node.js/Express** or **Python/FastAPI**) supporting bank CSV/PDF statement uploads, automated transaction categorization, and recurring expense detection              |   ![Planned](https://img.shields.io/badge/Planned-v3.0-6a1b9a?style=flat-square)   |

---

## 👨‍💻 Author

**Darshil Chitranshi**

- 🌐 **Live App:** [dhantrax.vercel.app](https://dhantrax.vercel.app)
- 💼 **LinkedIn:** [linkedin.com/in/darshil-chitranshi](https://www.linkedin.com/in/darshil-chitranshi/)
- 💻 **GitHub:** [github.com/Darshil224](https://github.com/Darshil224)
- 📧 **Email:** [darshilchitranshi2204@gmail.com](mailto:darshilchitranshi2204@gmail.com)

---

<div align="center">
⭐ If you found this project useful or interesting, consider giving the repository a star!
</div>
