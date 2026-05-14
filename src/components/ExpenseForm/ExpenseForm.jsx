import { useState } from 'react'
import './ExpenseForm.css'

// Categories available for selection
const CATEGORIES = ['Food', 'Travel', 'Marketing', 'Utilities', 'Other']

// Default/empty form state
const EMPTY_FORM = { name: '', amount: '', category: 'Food' }

export default function ExpenseForm({ onAddExpense }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [shake, setShake] = useState(false)

  // Update a single field in the form state
  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // Clear the error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // Validate form fields and return error messages
  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Expense name is required'
    else if (form.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters'

    if (!form.amount) newErrors.amount = 'Amount is required'
    else if (isNaN(form.amount) || Number(form.amount) <= 0) newErrors.amount = 'Enter a valid positive amount'
    else if (Number(form.amount) > 1000000) newErrors.amount = 'Amount seems too large'

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      // Show errors and shake animation
      setErrors(validationErrors)
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }

    // Pass the new expense up to App.jsx
    onAddExpense({
      name: form.name.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
    })

    // Reset form
    setForm(EMPTY_FORM)
    setErrors({})
  }

  return (
    <div className="card">
      <h2 className="card-title">
        <span className="title-icon">➕</span>
        Add Expense
      </h2>

      <form
        className={`expense-form ${shake ? 'shake' : ''}`}
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Expense Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="name">Expense Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-input ${errors.name ? 'input-error' : ''}`}
            placeholder="e.g. Coffee, Flights, Ads..."
            value={form.name}
            onChange={handleChange}
            maxLength={60}
          />
          {errors.name && <span className="error-msg">⚠ {errors.name}</span>}
        </div>

        {/* Amount */}
        <div className="form-group">
          <label className="form-label" htmlFor="amount">Amount (USD)</label>
          <div className="input-with-prefix">
            <span className="input-prefix">$</span>
            <input
              id="amount"
              name="amount"
              type="number"
              className={`form-input prefixed ${errors.amount ? 'input-error' : ''}`}
              placeholder="0.00"
              value={form.amount}
              onChange={handleChange}
              min="0"
              step="0.01"
            />
          </div>
          {errors.amount && <span className="error-msg">⚠ {errors.amount}</span>}
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label" htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            className="form-select"
            value={form.category}
            onChange={handleChange}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-submit">
          Add Expense
        </button>
      </form>
    </div>
  )
}
