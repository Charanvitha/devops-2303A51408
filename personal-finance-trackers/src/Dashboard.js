import React, { useState } from 'react';
import Income from './Income';
import Expenses from './Expenses';
import './Dashboard.css';

function Dashboard() {
  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const addIncome = (amount, source) => {
    setIncome([...income, { amount: parseFloat(amount), source, id: Date.now() }]);
  };

  const addExpense = (amount, category) => {
    setExpenses([...expenses, { amount: parseFloat(amount), category, id: Date.now() }]);
  };

  const removeIncome = (id) => {
    setIncome(income.filter(item => item.id !== id));
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const totalIncome = income.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="dashboard">
      <h1>Personal Finance Tracker</h1>
      
      <div className="summary">
        <div className="summary-card income-card">
          <h3>Total Income</h3>
          <p>${totalIncome.toFixed(2)}</p>
        </div>
        <div className="summary-card expense-card">
          <h3>Total Expenses</h3>
          <p>${totalExpenses.toFixed(2)}</p>
        </div>
        <div className={`summary-card balance-card ${balance >= 0 ? 'positive' : 'negative'}`}>
          <h3>Balance</h3>
          <p>${balance.toFixed(2)}</p>
        </div>
      </div>

      <div className="content">
        <Income onAddIncome={addIncome} income={income} onRemoveIncome={removeIncome} />
        <Expenses onAddExpense={addExpense} expenses={expenses} onRemoveExpense={removeExpense} />
      </div>
    </div>
  );
}

export default Dashboard;
