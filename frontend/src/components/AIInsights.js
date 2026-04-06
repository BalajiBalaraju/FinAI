'use client';
import { useState, useEffect } from 'react';
import api from '@/services/api';

export default function AIInsights() {
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      setLoading(true);
      const res = await api.get('/ai/insights');
      setInsights(res.data.data);
    } catch (err) {
      setInsights('Failed to load AI insights.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card ai-card shadow" style={{ marginBottom: '1.5rem', background: 'linear-gradient(to right, #ffffff, #f3f4f6)', borderLeft: '4px solid var(--primary)' }}>
      <h3 className="card-title" style={{ color: 'var(--primary)' }}>✨ AI Financial Insights</h3>
      {loading ? (
        <p className="text-muted">Analyzing your spending patterns...</p>
      ) : (
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', fontSize: '0.95rem' }}>{insights}</div>
      )}
    </div>
  );
}
