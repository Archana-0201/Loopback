export default function Timeline({ history = [] }) {
  if (!history.length) {
    return <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No status updates yet.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.75rem' }}>
      {history.map((entry, idx) => (
        <div
          key={idx}
          style={{
            display: 'flex',
            gap: '0.75rem',
            alignItems: 'flex-start',
            borderLeft: '2px solid #cbd5e1',
            paddingLeft: '1rem',
          }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>{entry.status}</div>
            {entry.note && (
              <div style={{ fontSize: '0.9rem', color: '#334155', marginTop: '0.15rem' }}>
                {entry.note}
              </div>
            )}
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
              {new Date(entry.changedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
              {entry.changedBy?.name ? ` • by ${entry.changedBy.name}` : ''}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
