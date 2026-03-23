import React, { useState } from 'react';
import './Expenses.css';

function Expenses({ onAddExpense, expenses, onRemoveExpense }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount && category) {
      onAddExpense(amount, category);
      setAmount('');
      setCategory('');
    }
  };

  return (
    <div className="expenses-section">
      <h2>Expenses</h2>
      <form onSubmit={handleSubmit} className="expenses-form">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01"
        />
        <input
          type="text"
          placeholder="Expense Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>

      <div className="expenses-list">
        {expenses.map(item => (
          <div key={item.id} className="expense-item">
            <span>{item.category}</span>
            <span className="amount">${item.amount.toFixed(2)}</span>
            <button onClick={() => onRemoveExpense(item.id)} className="delete-btn">×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Expenses;
