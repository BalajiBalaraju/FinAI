# 🚀 FinAI – AI-Powered Personal Finance & Insights Platform

![FinAI Banner](https://via.placeholder.com/1200x400?text=FinAI+-+Intelligent+Finance+Management)

**FinAI** is a comprehensive, production-ready full-stack web application designed to help users track their income and expenses, visualize financial data through intuitive charts, and receive actionable, AI-driven insights. Designed with a sleek, premium UI and built on a secure, scalable architecture, FinAI goes beyond traditional budgeting tools by actively predicting financial trends and offering a conversational AI assistant.

---

## ✨ Features

- 🔐 **Secure Authentication**: JWT-based login and registration with Bcrypt password hashing.
- 💰 **Transaction Management**: Full CRUD capabilities for income and expenses with smart auto-categorization.
- 📊 **Advanced Analytics**: Real-time aggregation pipelines computing monthly summaries and category breakdowns.
- 🧠 **AI Financial Insights**: Integration with OpenAI API to analyze spending patterns and offer highly personalized financial advice.
- 💬 **Interactive AI Chatbot**: Chat directly with your financial data to uncover where you are overspending.
- 🎯 **Smart Budgeting & Goals**: Set strict monthly limits with visual alerts (warning/danger thresholds) and track goal-based savings (e.g., "Europe Trip").
- 🔮 **Predictive Forecasting**: 90-day moving average algorithms predicting next month's income, expenses, and savings propensity.
- 📄 **Report Generation**: Instantly export beautifully formatted CSV reports of your entire financial history.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js (App Router)
- **Styling**: Modern, responsive Vanilla CSS architecture (Grid/Flexbox)
- **Data Fetching**: Axios interceptors with centralized API management
- **Visualization**: Recharts for animated, performant SVG charts

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB & Mongoose (with compound multi-key indexing for performance)
- **Security**: Helmet, Express Rate Limit, Express Validator, Mongo Sanitize
- **AI Integration**: OpenAI SDK (gpt-4o-mini)

---

## 📸 Screenshots

| Dashboard Overview | AI Capabilities |
| :---: | :---: |
| ![Dashboard Overview](https://via.placeholder.com/600x300?text=Dashboard+UI+Screenshot) | ![AI Insights](https://via.placeholder.com/600x300?text=AI+Insights+%26+Chatbot) |

| Smart Budgets | Goal Tracking |
| :---: | :---: |
| ![Budgets](https://via.placeholder.com/600x300?text=Smart+Budgets) | ![Goals](https://via.placeholder.com/600x300?text=Savings+Goals) |

---

## 🚀 Installation Guide

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account (or local MongoDB)
- OpenAI API Key

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/FinAI.git
cd FinAI
```

### 2. Setup Backend
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
CLIENT_URL=http://localhost:3000
```
Start the backend development server:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
```
Create a `.env.local` file in the `frontend` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```
Start the frontend development server:
```bash
npm run dev
```

The application will now be actively running at `http://localhost:3000`.

---

## 🌍 Deployment

- **Backend (Render)**: [https://finai-backend-production.onrender.com](https://render.com)
- **Frontend (Vercel)**: [https://finai-finance-app.vercel.app](https://vercel.com)
- **Live Demo**: [Click Here to View Demo](#) *(Replace with actual link)*

> **Note**: For step-by-step production routing configuration, refer to `DEPLOYMENT_GUIDE.md` located in the root directory.

---

## 📡 API Documentation (Core Endpoints)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register a new user | Public |
| **POST** | `/api/auth/login` | Authenticate user & get token | Public |
| **GET** | `/api/transactions` | Fetch all user transactions | Private |
| **POST** | `/api/transactions` | Add a transaction (supports auto-category) | Private |
| **GET** | `/api/analytics` | Get aggregated stats & chart data | Private |
| **GET** | `/api/ai/insights` | Get OpenAI-generated spending insights | Private |
| **POST** | `/api/ai/chat` | Chat natively against transaction history | Private |
| **GET** | `/api/budgets` | Fetch budget limits + real-time % usage | Private |
| **POST** | `/api/goals` | Instantiate a new savings goal target | Private |

---

## 📁 Folder Structure

```text
FinAI/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Route business logic (AI, Analytics, Auth, etc.)
│   ├── middlewares/     # Auth, Error handling, Express Validators
│   ├── models/          # Mongoose Schemas (User, Transaction, Budget, Goal)
│   ├── routes/          # Express API route mapping
│   ├── services/        # OpenAI API interaction layer
│   ├── utils/           # Auto-Categorization logic
│   └── server.js        # Express entry point
└── frontend/
    ├── src/
    │   ├── app/         # Next.js App Router (Layouts, Pages, globals.css)
    │   ├── components/  # Reusable UI (StatCards, AI Chatbot, Goals, Charts)
    │   └── services/    # Axios interceptors pointing to Backend
    ├── public/          # Static assets
    └── next.config.mjs  # Next.js optimization rules
```

---

## 🔮 Future Improvements

- **Plaid Integration**: Automatically sync live bank transactions directly into the database.
- **Dark Mode**: Add a system-level theme toggle inside the Next.js `globals.css` map.
- **Mobile Application**: Wrap the PWA into a React-Native binary to drop on iOS/Android stores leveraging the exact same backend endpoints.

---
*Elevate your financial trajectory with FinAI.*
