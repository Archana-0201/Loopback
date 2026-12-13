export default function FormError({ message }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      style={{
        backgroundColor: '#fef2f2',
        color: '#b91c1c',
        border: '1px solid #fecaca',
        borderRadius: '6px',
        padding: '0.75rem 1rem',
        marginBottom: '1rem',
        fontSize: '0.9rem',
      }}
    >
      {message}
    </div>
  );
}
