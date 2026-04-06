'use client';
import { useState, useEffect } from 'react';
import api from '@/services/api';

export default function BudgetModule() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ category: '', limit: '' });

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const res = await api.get('/budgets');
      setBudgets(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSetBudget = async (e) => {
    e.preventDefault();
    try {
      await api.post('/budgets', formData);
      setFormData({ category: '', limit: '' });
      fetchBudgets();
    } catch (err) {
      alert('Error setting budget');
    }
  };

  return (
    <div className="card budget-card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid #F59E0B' }}>
      <h3 className="card-title" style={{ color: 'var(--text-dark)' }}>🎯 Monthly Budgets tracking</h3>
      
      <form className="form-row" onSubmit={handleSetBudget} style={{ marginBottom: '1.5rem' }}>
        <div className="form-group" style={{ flex: '2', margin: 0 }}>
          <input 
            type="text" 
            placeholder="Category (e.g. Food & Dining)..." 
            value={formData.category} 
            onChange={(e) => setFormData({...formData, category: e.target.value})} 
            required 
            style={{ padding: '0.625rem' }}
          />
        </div>
        <div className="form-group" style={{ flex: '1', margin: 0 }}>
          <input 
            type="number" 
            placeholder="Limit ($)" 
            value={formData.limit} 
            onChange={(e) => setFormData({...formData, limit: e.target.value})} 
            required min="1"
            style={{ padding: '0.625rem' }}
          />
        </div>
        <button className="btn-primary" style={{ padding: '0.625rem 1.5rem' }}>Set</button>
      </form>

      {loading ? <p className="text-muted">Calculating real-time limits...</p> : budgets.length === 0 ? <p className="text-muted">No budgets set yet.</p> : (
        <div className="budgets-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {budgets.map(b => (
            <div key={b._id} className="budget-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <strong style={{ textTransform: 'capitalize', fontSize: '0.95rem' }}>{b.category}</strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>${b.spent.toLocaleString(undefined, {minimumFractionDigits: 2})} / ${b.limit.toLocaleString()}</span>
              </div>
              <div style={{ background: 'var(--border)', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${Math.min(b.percentage, 100)}%`, 
                  background: b.alert === 'danger' ? '#DC2626' : b.alert === 'warning' ? '#F59E0B' : '#10B981',
                  transition: 'width 0.8s ease-out'
                }} />
              </div>
              {b.alert === 'danger' && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginTop: '0.35rem', fontWeight: 600 }}>⚠️ Budget severely exceeded by ${(b.spent - b.limit).toLocaleString()}</p>}
              {b.alert === 'warning' && <p style={{ color: '#F59E0B', fontSize: '0.8rem', marginTop: '0.35rem', fontWeight: 500 }}>⚠️ Caution: Approaching upper limit ({b.percentage}%)</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
