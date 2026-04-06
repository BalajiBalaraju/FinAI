export default function StatCard({ title, value, type }) {
  const isPositive = type === 'income' || (type === 'balance' && parseFloat(value) >= 0);
  const colorClass = type === 'expense' ? 'text-danger' : (isPositive ? 'text-success' : '');

  return (
    <div className="stat-card card">
      <h4>{title}</h4>
      <p className={`stat-value ${colorClass}`}>
        ${parseFloat(value || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
    </div>
  );
}
