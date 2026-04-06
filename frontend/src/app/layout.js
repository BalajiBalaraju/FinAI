import './globals.css';
import ClientLayoutWrapper from '@/components/ClientLayoutWrapper';

export const metadata = {
  title: 'FinAI - Personal Finance',
  description: 'AI-Powered Personal Finance & Insights Platform',
};

export default function RootLayout({ children }) {
  // We use a client wrapper to conditionally render the sidebar and prevent hydration mismatch
  return (
    <html lang="en">
      <body>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
