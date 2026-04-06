'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';

import StatCard from '@/components/StatCard';
import TransactionForm from '@/components/TransactionForm';
import TransactionList from '@/components/TransactionList';
import AnalyticsCharts from '@/components/AnalyticsCharts';
import AIInsights from '@/components/AIInsights';
import AIChatbot from '@/components/AIChatbot';
import BudgetModule from '@/components/BudgetModule';
import GoalModule from '@/components/GoalModule';
import PredictionsPanel from '@/components/PredictionsPanel';

import { motion } from 'framer-motion';

export default function Dashboard() {
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [addingTx, setAddingTx] = useState(false);
  const [error, setError] = useState('');
  
  const [analytics, setAnalytics] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    // If no token exists in localStorage, redirect to Login
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
    if (!userInfo || !userInfo.token) {
      router.push('/login');
      return;
    }
    
    if (userInfo.name) {
      setUserName(userInfo.name.split(' ')[0]); // Get first name
    }
    
    fetchDashboardData();
  }, [router]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [analyticsRes, txRes] = await Promise.all([
        api.get('/analytics'),
        api.get('/transactions')
      ]);

      setAnalytics(analyticsRes.data.data);
      setTransactions(txRes.data.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load dashboard data');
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
      // Wait for the backend update to finish, then fetch fresh dashboard
      await fetchDashboardData();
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
      fetchDashboardData(); // Refreshes charts implicitly alongside tables
    } catch (err) {
      alert('Failed to delete transaction');
    }
  };

  const handleDownloadReport = async () => {
    try {
      const response = await api.get('/reports/download', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'finai_financial_report.csv');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      alert('Failed to download report');
    }
  };

  if (loading) {
    return (
      <div className="flex-center" style={{height: '100vh'}}>
        <h2>Loading FinAI Dashboard Ecosystem...</h2>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="dashboard-page">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
           <h1>Welcome back, {userName}!</h1>
           <p>Your financial summary and AI insights are ready.</p>
        </div>
        <button onClick={handleDownloadReport} className="btn-primary">
          <span style={{ marginRight: '8px' }}>⬇️</span> Download CSV Report
        </button>
      </div>
      {error && <div className="alert-danger" style={{ marginBottom: '1rem', color: '#f87171' }}>{error}</div>}

      {/* Top Stat Cards */}
      {analytics && analytics.totals && (
        <motion.div 
           initial={{ y: 20, opacity: 0 }} 
           animate={{ y: 0, opacity: 1 }} 
           transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
           className="stats-grid"
        >
          <StatCard title="Total Balance" value={analytics.totals.balance} type="balance" />
          <StatCard title="Total Income" value={analytics.totals.income} type="income" />
          <StatCard title="Total Expenses" value={analytics.totals.expenses} type="expense" />
        </motion.div>
      )}

      {/* AI Features & Predictive Analytics */}
      <div style={{ marginBottom: '2rem' }}>
        <PredictionsPanel />
      </div>
      
      <div className="charts-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           <AIInsights />
           <GoalModule />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           <AIChatbot />
           <BudgetModule />
        </div>
      </div>

      {/* Analytics Charts */}
      {analytics && (
        <AnalyticsCharts 
          categoryData={analytics.categoryData} 
          monthlyData={analytics.monthlyData} 
        />
      )}

      {/* Bottom section: Form and List */}
      <div className="bottom-grid">
        <div>
          <TransactionForm onSubmit={handleAddTransaction} loading={addingTx} />
        </div>
        <div>
          <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
        </div>
      </div>
    </motion.div>
  );
}
