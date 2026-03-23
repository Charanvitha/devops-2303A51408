import React, { useState } from 'react';
import './Income.css';

function Income({ onAddIncome, income, onRemoveIncome }) {
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount && source) {
      onAddIncome(amount, source);
      setAmount('');
      setSource('');
    }
  };

  return (
    <div className="income-section">
      <h2>Income</h2>
      <form onSubmit={handleSubmit} className="income-form">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01"
        />
        <input
          type="text"
          placeholder="Income Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
        <button type="submit">Add Income</button>
      </form>

      <div className="income-list">
        {income.map(item => (
          <div key={item.id} className="income-item">
            <span>{item.source}</span>
            <span className="amount">${item.amount.toFixed(2)}</span>
            <button onClick={() => onRemoveIncome(item.id)} className="delete-btn">×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Income;
