import ExpenseCard from '../ExpenseCard/ExpenseCard'
import './ExpenseList.css'

export default function ExpenseList({ expenses, onDeleteExpense }) {
  return (
    <div className="card expense-list-wrapper">
      <h2 className="card-title">
        <span className="title-icon">📋</span>
        All Expenses
        {expenses.length > 0 && (
          <span className="list-count">{expenses.length}</span>
        )}
      </h2>

      {/* Empty state */}
      {expenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💳</div>
          <h3 className="empty-title">No expenses yet</h3>
          <p className="empty-desc">
            Add your first expense using the form on the left to start tracking.
          </p>
        </div>
      ) : (
        <div className="expense-list">
          {expenses.map(expense => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onDelete={onDeleteExpense}
            />
          ))}
        </div>
      )}
    </div>
  )
}
