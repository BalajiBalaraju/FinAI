'use client';
import { useState, useEffect } from 'react';
import api from '@/services/api';

export default function PredictionsPanel() {
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      const res = await api.get('/analytics/predictions');
      setPredictions(res.data.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  if (loading) return null;

  return (
    <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid #8B5CF6' }}>
      <h3 className="card-title" style={{ color: 'var(--text-dark)' }}>🔮 Next Month Forecast</h3>
      {predictions ? (
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '120px' }}>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Expected Income</p>
            <p className="text-success fw-bold" style={{ fontSize: '1.5rem' }}>${predictions.expectedMonthlyIncome}</p>
          </div>
          <div style={{ flex: 1, minWidth: '120px' }}>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Expected Expenses</p>
            <p className="text-danger fw-bold" style={{ fontSize: '1.5rem' }}>${predictions.expectedMonthlyExpense}</p>
          </div>
          <div style={{ flex: 1, minWidth: '120px' }}>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Active Savings Propensity</p>
            <p className="fw-bold" style={{ fontSize: '1.5rem', color: predictions.expectedSavings >= 0 ? '#10B981' : '#DC2626' }}>
              {predictions.expectedSavings >= 0 ? '+' : ''}${predictions.expectedSavings}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-muted">Insufficient historical baseline data generated.</p>
      )}
    </div>
  );
}
