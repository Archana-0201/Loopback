import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';

const STATUS_FILTERS = ['', 'Requested', 'Approved', 'Picked Up', 'Completed', 'Rejected'];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [returns, setReturns] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadDashboard() {
    setLoading(true);
    setError('');
    const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
    try {
      const [statsRes, returnsRes] = await Promise.all([
        axiosClient.get('/admin/stats'),
        axiosClient.get(`/admin/returns${query}`),
      ]);
      setStats(statsRes.data);
      setReturns(returnsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, [statusFilter]);

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Overview of return requests and status management.
      </p>
      <FormError message={error} />

      {stats && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <StatCard label="Total Requests" value={stats.total} color="#0f172a" />
          <StatCard label="Pending" value={stats.pending} color="#d97706" />
          <StatCard label="In Progress" value={stats.inProgress} color="#2563eb" />
          <StatCard label="Completed" value={stats.completed} color="#16a34a" />
          <StatCard label="Rejected" value={stats.rejected} color="#dc2626" />
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Return Requests</h2>
        <button
          type="button"
          onClick={loadDashboard}
          disabled={loading}
          style={{
            padding: '0.45rem 0.75rem',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            background: '#fff',
            cursor: loading ? 'wait' : 'pointer',
          }}
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '0.45rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        >
          {STATUS_FILTERS.map((s) => (
            <option key={s || 'all'} value={s}>
              {s || 'All Statuses'}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading requests...</p>
      ) : returns.length === 0 ? (
        <p style={{ color: '#64748b' }}>No return requests match this filter.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                  <strong>{ret.product?.name || 'Product'}</strong>
                  <StatusBadge status={ret.status} />
                </div>
                <p style={{ fontSize: '0.85rem', color: '#475569' }}>
                  {ret.user?.name} • Order {ret.order?.orderNumber} • {ret.resolution} • {ret.reason}
                </p>
              </div>
              <Link
                to={`/admin/returns/${ret._id}`}
                style={{
                  padding: '0.45rem 0.9rem',
                  background: '#2563eb',
                  color: '#fff',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                }}
              >
                Review
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
