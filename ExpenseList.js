import React from 'react';

function ExpenseList({ expenses, onRemoveExpense }) {
  
  if (expenses.length === 0) {
    return <p className="no-expenses">No expenses added yet. Hooray!</p>;
  }

  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <li key={expense.id} className="expense-item">
          <div className="expense-info">
            <span className="expense-title">{expense.title}</span>
            <span className="expense-amount">${expense.amount.toFixed(2)}</span>
          </div>
          <button 
            className="delete-btn" 
            onClick={() => onRemoveExpense(expense.id)}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;