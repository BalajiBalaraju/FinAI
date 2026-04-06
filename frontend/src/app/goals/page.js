'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GoalModule from '@/components/GoalModule';

export default function GoalsPage() {
  const router = useRouter();

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
    if (!userInfo || !userInfo.token) {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="dashboard-page" style={{ padding: '2rem' }}>
      <div className="dashboard-header" style={{ marginBottom: '2rem' }}>
        <h1>Savings Goals</h1>
        <p>Track your long-term savings goals and deposit towards them.</p>
      </div>
      
      <div style={{ maxWidth: '800px' }}>
        {/* GoalModule itself fetches its own data according to its current component logic */}
        <GoalModule />
      </div>
    </div>
  );
}
