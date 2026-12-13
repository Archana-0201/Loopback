import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav
      style={{
        backgroundColor: '#0f172a',
        color: '#fff',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Link to="/" style={{ color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: '1.1rem' }}>
          LoopBack
        </Link>
        {user.role === 'customer' && (
          <>
            <Link to="/orders" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              My Orders
            </Link>
            <Link to="/returns" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              My Returns
            </Link>
            <Link to="/products" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Products
            </Link>
          </>
        )}
        {user.role === 'admin' && (
          <Link to="/admin" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
            Admin Dashboard
          </Link>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.9rem' }}>
        <span>
          {user.name} ({user.role})
        </span>
        <button
          onClick={handleLogout}
          style={{
            background: '#334155',
            color: '#fff',
            border: 'none',
            padding: '0.35rem 0.75rem',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
