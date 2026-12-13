import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FormError from '../../components/FormError';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('customer'); // 'customer' | 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function switchMode(nextMode) {
    setMode(nextMode);
    setError('');
    if (nextMode === 'admin') {
      setEmail('admin@loopback.com');
      setPassword('');
    } else {
      setEmail('');
      setPassword('');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Email and password are required');
      return;
    }

    setSubmitting(true);
    try {
      const user = await login(email.trim(), password);
      if (mode === 'admin' && user.role !== 'admin') {
        setError('This account does not have admin privileges');
        return;
      }
      navigate(user.role === 'admin' ? '/admin' : '/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container" style={{ maxWidth: '440px', marginTop: '3rem' }}>
      <div
        style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2563eb', letterSpacing: '0.05em' }}>
            LOOPBACK
          </div>
          <h1 style={{ marginTop: '0.25rem' }}>
            {mode === 'admin' ? 'Admin Sign In' : 'Customer Sign In'}
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            {mode === 'admin'
              ? 'Review return requests and manage statuses.'
              : 'Manage your product returns and exchanges.'}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.5rem',
            background: '#f1f5f9',
            padding: '0.25rem',
            borderRadius: '8px',
            marginBottom: '1.25rem',
          }}
        >
          <button
            type="button"
            onClick={() => switchMode('customer')}
            style={{
              padding: '0.5rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: mode === 'customer' ? '#fff' : 'transparent',
              color: mode === 'customer' ? '#0f172a' : '#64748b',
              boxShadow: mode === 'customer' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            }}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => switchMode('admin')}
            style={{
              padding: '0.5rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: mode === 'admin' ? '#fff' : 'transparent',
              color: mode === 'admin' ? '#0f172a' : '#64748b',
              boxShadow: mode === 'admin' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            }}
          >
            Login as Admin
          </button>
        </div>

        <FormError message={error} />

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={mode === 'admin' ? 'admin@loopback.com' : 'you@example.com'}
              required
              style={{ padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.9rem', fontWeight: 500 }}>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
              style={{ padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: '0.7rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: mode === 'admin' ? '#0f172a' : '#2563eb',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.95rem',
              cursor: 'pointer',
              marginTop: '0.25rem',
            }}
          >
            {submitting ? 'Signing in...' : mode === 'admin' ? 'Sign In to Admin Dashboard' : 'Sign In'}
          </button>
        </form>

        {mode === 'customer' ? (
          <p style={{ marginTop: '1.25rem', fontSize: '0.9rem', textAlign: 'center', color: '#475569' }}>
            New customer? <Link to="/register">Create an account</Link>
          </p>
        ) : (
          <p style={{ marginTop: '1.25rem', fontSize: '0.82rem', textAlign: 'center', color: '#64748b' }}>
            Demo Admin: <code>admin@loopback.com</code> / <code>Admin@123</code>
          </p>
        )}
      </div>
    </div>
  );
}
