import './SummaryPanel.css'

// Color map for each category — matches the CSS variables
const CATEGORY_COLORS = {
  Food:       { color: '#ff8c42', bg: 'rgba(255,140,66,0.12)', emoji: '🍔' },
  Travel:     { color: '#5c8fff', bg: 'rgba(92,143,255,0.12)', emoji: '✈️' },
  Marketing:  { color: '#c45cff', bg: 'rgba(196,92,255,0.12)', emoji: '📢' },
  Utilities:  { color: '#f5c842', bg: 'rgba(245,200,66,0.12)', emoji: '⚡' },
  Other:      { color: '#8b92a8', bg: 'rgba(139,146,168,0.12)', emoji: '📦' },
}

// Format a number as USD currency string
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

export default function SummaryPanel({ expenses, totalAmount }) {
  // Group expenses by category and sum amounts
  const categoryTotals = expenses.reduce((acc, expense) => {
    const cat = expense.category
    acc[cat] = (acc[cat] || 0) + Number(expense.amount)
    return acc
  }, {})

  const categoryEntries = Object.entries(categoryTotals)

  return (
    <div className="card summary-panel">
      <h2 className="card-title">
        <span className="title-icon">📊</span>
        Summary
      </h2>

      {/* Total Amount */}
      <div className="total-block">
        <span className="total-label">Total Spent</span>
        <span className="total-amount">{formatCurrency(totalAmount)}</span>
        <span className="total-count">
          {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'}
        </span>
      </div>

      {/* Category Breakdown */}
      {categoryEntries.length === 0 ? (
        <p className="summary-empty">No expenses yet. Start adding some!</p>
      ) : (
        <div className="category-breakdown">
          <p className="breakdown-label">Breakdown by Category</p>
          {categoryEntries
            .sort((a, b) => b[1] - a[1]) // sort highest first
            .map(([cat, amount]) => {
              const config = CATEGORY_COLORS[cat] || CATEGORY_COLORS.Other
              const percentage = totalAmount > 0 ? (amount / totalAmount) * 100 : 0
              return (
                <div key={cat} className="category-row">
                  <div className="category-row-left">
                    <span className="cat-emoji">{config.emoji}</span>
                    <span className="cat-name">{cat}</span>
                  </div>
                  <div className="category-row-right">
                    <span className="cat-amount" style={{ color: config.color }}>
                      {formatCurrency(amount)}
                    </span>
                    <span className="cat-pct">{percentage.toFixed(0)}%</span>
                  </div>
                  {/* Progress bar */}
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                        background: config.color,
                      }}
                    />
                  </div>
                </div>
              )
            })}
        </div>
      )}
    </div>
  )
}
