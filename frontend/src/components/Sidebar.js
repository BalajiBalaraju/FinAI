'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Sidebar() {
  const router = useRouter();
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setIsLogged(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setIsLogged(false);
    router.push('/login');
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>FinAI</h2>
      </div>
      <nav className="nav-menu">
        <ul>
          <li><Link href="/dashboard">Dashboard</Link></li>
          <li><Link href="/transactions">Transactions</Link></li>
          <li><Link href="/goals">Goals</Link></li>
          {isLogged ? (
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>Logout</a></li>
          ) : (
            <li><Link href="/login">Login</Link></li>
          )}
        </ul>
      </nav>
    </aside>
  );
}
