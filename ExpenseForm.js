import React, { useState } from 'react';

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid title and amount!');
      return;
    } // Fixed missing brace here

    const expenseData = {
      id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Date.now().toString(),
      title: title,
      amount: parseFloat(amount)
    };

    onAddExpense(expenseData);
    setTitle('');
    setAmount('');
  };

  return (
    <form onSubmit={submitHandler} className="expense-form">
      <div className="input-group">
        <input 
          type="text" 
          placeholder="Expense Name (e.g., Groceries)" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input 
          type="number" 
          step="0.01"
          placeholder="Amount ($)" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </div>
    </form>
  );
}

export default ExpenseForm;