'use client';

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="card">
        <h3 className="card-title">Recent Transactions</h3>
        <p className="text-muted">No transactions found.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="card-title">Recent Transactions</h3>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t._id}>
                <td>{new Date(t.date).toLocaleDateString()}</td>
                <td style={{ textTransform: 'capitalize' }}>{t.category}</td>
                <td>{t.description || '-'}</td>
                <td className={t.type === 'expense' ? 'text-danger fw-bold' : 'text-success fw-bold'}>
                  {t.type === 'expense' ? '-' : '+'}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td>
                  <button onClick={() => onDelete(t._id)} className="btn-danger-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
