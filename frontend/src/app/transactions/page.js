'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import TransactionForm from '@/components/TransactionForm';
import TransactionList from '@/components/TransactionList';

export default function TransactionsPage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingTx, setAddingTx] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
    if (!userInfo || !userInfo.token) {
      router.push('/login');
      return;
    }
    fetchTransactions();
  }, [router]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get('/transactions');
      setTransactions(res.data.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load transactions');
      if (err.response?.status === 401) {
        localStorage.removeItem('userInfo');
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = async (formData) => {
    try {
      setAddingTx(true);
      await api.post('/transactions', formData);
      await fetchTransactions();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add transaction');
    } finally {
      setAddingTx(false);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      alert('Failed to delete transaction');
    }
  };

  if (loading) {
    return <div className="flex-center" style={{ height: '100vh' }}><h2>Loading Transactions...</h2></div>;
  }

  return (
    <div className="dashboard-page" style={{ padding: '2rem' }}>
      <div className="dashboard-header" style={{ marginBottom: '2rem' }}>
        <h1>Transactions</h1>
        <p>Manage your entire transaction history history</p>
      </div>
      {error && <div className="alert-danger" style={{ marginBottom: '1rem', color: 'red' }}>{error}</div>}
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div>
          <TransactionForm onSubmit={handleAddTransaction} loading={addingTx} />
        </div>
        <div>
          <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
        </div>
      </div>
    </div>
  );
}
