'use client';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import { useEffect, useState } from 'react';

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAuthPage = pathname === '/login' || pathname === '/register';
  const isHomePage = pathname === '/';

  if (!mounted) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>; // prevent hydration mismatch visually
  }

  // Hide sidebar completely on auth pages, or let home page be clean
  const showSidebar = !isAuthPage && !isHomePage;

  return (
    <div className={showSidebar ? "app-layout" : "full-layout"}>
      {showSidebar && <Sidebar />}
      <main className={showSidebar ? "main-content" : "full-content"}>
        {children}
      </main>
    </div>
  );
}
