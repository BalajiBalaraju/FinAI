'use client';
import { useState, useEffect } from 'react';
import api from '@/services/api';

export default function GoalModule() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', targetAmount: '', deadline: '' });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const res = await api.get('/goals');
      setGoals(res.data.data);
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  };

  const handleCreateGoal = async (e) => {
    e.preventDefault();
    try {
      await api.post('/goals', formData);
      setFormData({ title: '', targetAmount: '', deadline: '' });
      fetchGoals();
    } catch (err) { alert('Failed to create goal'); }
  };

  const addFund = async (id, amount) => {
    try {
      await api.post(`/goals/${id}/fund`, { amount });
      fetchGoals();
    } catch (err) { alert('Failed to add funds'); }
  };

  return (
    <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid #10B981' }}>
      <h3 className="card-title">🏆 Portfolio Savings Goals</h3>
      
      <form className="form-row" onSubmit={handleCreateGoal} style={{ marginBottom: '1.5rem' }}>
        <div className="form-group" style={{ flex: '2', margin: 0 }}>
          <input type="text" placeholder="Goal (e.g. Europe Trip)" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required style={{ padding: '0.625rem' }} />
        </div>
        <div className="form-group" style={{ flex: '1.25', margin: 0 }}>
          <input type="number" placeholder="Target ($)" value={formData.targetAmount} onChange={e => setFormData({...formData, targetAmount: e.target.value})} required min="1" style={{ padding: '0.625rem' }} />
        </div>
        <div className="form-group" style={{ flex: '1.5', margin: 0 }}>
          <input type="date" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} required style={{ padding: '0.625rem' }} />
        </div>
        <button className="btn-primary" style={{ padding: '0.625rem 1rem' }}>Initiate</button>
      </form>

      {loading ? <p className="text-muted">Aligning goals...</p> : goals.length === 0 ? <p className="text-muted">No tactical goals established.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {goals.map(g => (
            <div key={g._id} style={{ background: '#F9FAFB', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <strong style={{ fontSize: '1rem' }}>{g.title} {g.isCompleted && '🎉 Completed'}</strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>${parseFloat(g.currentAmount).toLocaleString()} / ${parseFloat(g.targetAmount).toLocaleString()} ({g.percentage}%)</span>
              </div>
              <div style={{ background: 'var(--border)', height: '16px', borderRadius: '8px', overflow: 'hidden', marginBottom: '0.75rem', marginTop: '0.75rem' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${g.percentage}%`, 
                  background: g.isCompleted ? '#10B981' : 'linear-gradient(90deg, var(--primary) 0%, rgba(139,92,246,1) 100%)',
                  transition: 'width 0.8s ease-out'
                }} />
              </div>
              {!g.isCompleted && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => addFund(g._id, 100)} className="btn-primary" style={{ background: '#E5E7EB', color: '#374151', padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>Deposit $100</button>
                  <button onClick={() => addFund(g._id, g.targetAmount - g.currentAmount)} className="btn-primary" style={{ background: '#E5E7EB', color: '#10B981', padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: 600 }}>Fully Fund</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
