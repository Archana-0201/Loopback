export default function StatCard({ label, value, color = '#2563eb' }) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderTop: `4px solid ${color}`,
        borderRadius: '8px',
        padding: '1rem 1.25rem',
      }}
    >
      <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: '1.75rem', fontWeight: 700, marginTop: '0.25rem', color: '#0f172a' }}>
        {value}
      </div>
    </div>
  );
}
