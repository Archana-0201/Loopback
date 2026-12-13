import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';
import StatusBadge from '../../components/StatusBadge';

export default function ReturnsPage() {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  async function loadReturns() {
    setRefreshing(true);
    setError('');
    try {
      const res = await axiosClient.get('/returns');
      setReturns(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load returns');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadReturns();
  }, []);

  if (loading) return <div className="container">Loading return requests...</div>;

  return (
    <div className="container">
      <h1>My Returns</h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Track the status of your return, exchange, and replacement requests.
      </p>
      <FormError message={error} />
      <button
        type="button"
        onClick={loadReturns}
        disabled={refreshing}
        style={{
          marginBottom: '1rem',
          padding: '0.45rem 0.9rem',
          borderRadius: '6px',
          border: '1px solid #cbd5e1',
          background: '#fff',
          cursor: refreshing ? 'wait' : 'pointer',
        }}
      >
        {refreshing ? 'Refreshing...' : 'Refresh'}
      </button>
      {returns.length === 0 ? (
        <p>
          You have no return requests yet. <Link to="/orders">View your orders</Link> to submit one.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {returns.map((ret) => (
            <div
              key={ret._id}
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '1rem 1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                  <h3>{ret.product?.name || 'Product'}</h3>
                  <StatusBadge status={ret.status} />
                </div>
                <p style={{ fontSize: '0.85rem', color: '#475569' }}>
                  Order {ret.order?.orderNumber} • {ret.resolution} • Reason: {ret.reason}
                </p>
              </div>
              <Link
                to={`/returns/${ret._id}`}
                style={{
                  padding: '0.45rem 0.9rem',
                  background: '#2563eb',
                  color: '#fff',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                }}
              >
                Track
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
