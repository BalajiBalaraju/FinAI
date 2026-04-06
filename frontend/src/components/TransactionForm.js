'use client';
import { useState } from 'react';

export default function TransactionForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    amount: '',
    type: 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    // Don't reset category, users often enter multiple from same category
    setFormData({ ...formData, amount: '', description: '' });
  };

  return (
    <div className="card">
      <h3 className="card-title">Add Transaction</h3>
      <form className="base-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type</label>
          <select 
            value={formData.type} 
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Amount ($)</label>
            <input 
              type="number" 
              required 
              min="0.01" 
              step="0.01"
              value={formData.amount} 
              onChange={(e) => setFormData({...formData, amount: e.target.value})} 
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input 
              type="date" 
              required 
              value={formData.date} 
              onChange={(e) => setFormData({...formData, date: e.target.value})} 
            />
          </div>
        </div>
        <div className="form-group">
          <label>Category</label>
          <input 
            type="text" 
            required 
            placeholder="e.g. Groceries, Salary..."
            value={formData.category} 
            onChange={(e) => setFormData({...formData, category: e.target.value})} 
          />
        </div>
        <div className="form-group">
          <label>Description (Optional)</label>
          <input 
            type="text" 
            placeholder="Details..."
            value={formData.description} 
            onChange={(e) => setFormData({...formData, description: e.target.value})} 
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
          {loading ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
}
