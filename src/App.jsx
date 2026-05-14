import { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm/ExpenseForm'
import ExpenseList from './components/ExpenseList/ExpenseList'
import SummaryPanel from './components/SummaryPanel/SummaryPanel'
import CurrencyConverter from './components/CurrencyConverter/CurrencyConverter'

// Utility: load expenses from localStorage (persist after refresh)
function loadExpenses() {
  try {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function App() {
  // All expenses stored as an array of objects
  const [expenses, setExpenses] = useState(loadExpenses)

  // Persist expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  // Add a new expense to the list
  function handleAddExpense(expense) {
    setExpenses(prev => [
      { ...expense, id: Date.now() }, // unique id using timestamp
      ...prev
    ])
  }

  // Remove an expense by its id
  function handleDeleteExpense(id) {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  // Calculate total of all expenses (in USD/base currency)
  const totalAmount = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">💸</div>
            <span className="logo-text">Expense<span>IQ</span></span>
          </div>
          <span className="header-badge">Personal Finance</span>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="main-content">
        <div className="page-title">
          <h1>Track Every <span>Rupee.</span></h1>
          <p>Add expenses, view breakdowns, and convert currencies in real-time.</p>
        </div>

        <div className="grid-layout">
          {/* Left Column: Form + Currency Converter */}
          <aside className="left-column">
            <ExpenseForm onAddExpense={handleAddExpense} />
            <CurrencyConverter totalAmount={totalAmount} />
          </aside>

          {/* Right Column: Summary + Expense List */}
          <section className="right-column">
            <SummaryPanel expenses={expenses} totalAmount={totalAmount} />
            <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
          </section>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        Built with React + Vite &nbsp;·&nbsp; Currency data from Frankfurter API
      </footer>
    </div>
  )
}
