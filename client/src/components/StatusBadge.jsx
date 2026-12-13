const STATUS_STYLES = {
  Requested: { background: '#fef3c7', color: '#92400e' },
  Approved: { background: '#dbeafe', color: '#1e40af' },
  'Picked Up': { background: '#e0e7ff', color: '#3730a3' },
  Completed: { background: '#dcfce7', color: '#166534' },
  Rejected: { background: '#fee2e2', color: '#991b1b' },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || { background: '#f1f5f9', color: '#334155' };
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.25rem 0.65rem',
        borderRadius: '999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        backgroundColor: style.background,
        color: style.color,
      }}
    >
      {status}
    </span>
  );
}
