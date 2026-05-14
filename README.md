# 💸 ExpenseIQ — Personal Expense Tracker

A clean, responsive React application for logging, categorising, and managing personal expenses — with live currency conversion powered by the Frankfurter API.

> Built as part of the Marketing Mojito Web Developer Intern assignment.

---

## 🚀 Live Demo

🔗 **[View Live on Vercel →](https://expense-tracker-xi-five-93.vercel.app/)**  
📁 **[GitHub Repository →](https://github.com/Pranathi-0555/expense-tracker)**

---

## ✨ Features

- ➕ **Add Expenses** — Log expenses with a name, amount, and category
- 🗂 **Categories** — Food, Travel, Marketing, Utilities, Other
- 🗑 **Delete Expenses** — Remove any entry with one click
- 📊 **Live Summary** — Running total + category-wise breakdown with progress bars
- 🌍 **Currency Converter** — Real-time conversion to INR, EUR, GBP, JPY, AUD, CAD
- 💾 **Persistent Storage** — Expenses saved to localStorage; survive page refresh
- ✅ **Form Validation** — Inline error messages with shake animation
- 📱 **Fully Responsive** — Works on desktop (1600px) and mobile (414px)
- ⚡ **Error Handling** — Graceful fallback if the API is unavailable

---

## 🛠 Tech Stack

| Layer       | Tech                        |
|-------------|-----------------------------|
| Framework   | React 18 + Vite             |
| Styling     | Plain CSS (CSS Variables)   |
| State       | React Hooks (useState, useEffect) |
| Currency API | [Frankfurter.app](https://www.frankfurter.app/) |
| Deployment  | Vercel                      |
| Font        | Syne + DM Sans (Google Fonts) |

---

## 🧩 Component Structure

```
src/
├── App.jsx                          # Root component, global state
├── index.css                        # Global styles & CSS variables
└── components/
    ├── ExpenseForm/
    │   ├── ExpenseForm.jsx          # Add expense form with validation
    │   └── ExpenseForm.css
    ├── ExpenseList/
    │   ├── ExpenseList.jsx          # Renders all expense cards
    │   └── ExpenseList.css
    ├── ExpenseCard/
    │   ├── ExpenseCard.jsx          # Individual expense card
    │   └── ExpenseCard.css
    ├── SummaryPanel/
    │   ├── SummaryPanel.jsx         # Total + category breakdown
    │   └── SummaryPanel.css
    └── CurrencyConverter/
        ├── CurrencyConverter.jsx    # Live currency conversion
        └── CurrencyConverter.css
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16+
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/expense-tracker.git

# 2. Navigate into the project folder
cd expense-tracker

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🌍 API Used

**[Frankfurter API](https://www.frankfurter.app/)**  
- Free, no API key required  
- Endpoint: `https://api.frankfurter.app/latest?from=USD&to={CURRENCY}`  
- Returns live exchange rates from the European Central Bank  
- Loading and error states handled gracefully

---

## 📸 Screenshots

| Desktop View | Mobile View |
|---|---|
| *(Add screenshot here)* | *(Add screenshot here)* |

---

## 🔄 Possible Improvements

- Add expense editing functionality
- Date picker and date-based filtering
- Charts/graphs for visual spending analysis
- Export expenses as CSV
- Multiple currency base support
- Dark/light theme toggle

---

## 👤 Author

**[Pranathi Balireddygari]**  
📧 pranathibalireddy@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/Pranathi Balireddygari) | [GitHub](https://github.com/pranathi-0555)

---

## 📝 License

This project was built for assessment purposes for Marketing Mojito's Web Developer Internship.
