import './ExpenseCard.css'

// Maps category name to its color and emoji
const CATEGORY_CONFIG = {
  Food:      { color: '#ff8c42', emoji: '🍔', bg: 'rgba(255,140,66,0.1)' },
  Travel:    { color: '#5c8fff', emoji: '✈️', bg: 'rgba(92,143,255,0.1)' },
  Marketing: { color: '#c45cff', emoji: '📢', bg: 'rgba(196,92,255,0.1)' },
  Utilities: { color: '#f5c842', emoji: '⚡', bg: 'rgba(245,200,66,0.1)' },
  Other:     { color: '#8b92a8', emoji: '📦', bg: 'rgba(139,146,168,0.1)' },
}

export default function ExpenseCard({ expense, onDelete }) {
  const config = CATEGORY_CONFIG[expense.category] || CATEGORY_CONFIG.Other

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(expense.amount)

  return (
    <div className="expense-card" style={{ '--cat-color': config.color }}>
      {/* Left accent bar */}
      <div className="card-accent" style={{ background: config.color }} />

      {/* Category Badge */}
      <div
        className="cat-badge"
        style={{ background: config.bg, color: config.color }}
      >
        <span>{config.emoji}</span>
        <span>{expense.category}</span>
      </div>

      {/* Expense Info */}
      <div className="expense-info">
        <span className="expense-name">{expense.name}</span>
      </div>

      {/* Amount + Delete */}
      <div className="expense-actions">
        <span className="expense-amount">{formatted}</span>
        <button
          className="btn-delete"
          onClick={() => onDelete(expense.id)}
          aria-label={`Delete ${expense.name}`}
          title="Delete expense"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
