import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';
import StatusBadge from '../../components/StatusBadge';
import Timeline from '../../components/Timeline';

const NEXT_STATUSES = {
  Requested: ['Approved', 'Rejected'],
  Approved: ['Picked Up'],
  'Picked Up': ['Completed'],
  Completed: [],
  Rejected: [],
};

export default function AdminReturnDetailPage() {
  const { id } = useParams();
  const [ret, setRet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionError, setActionError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    axiosClient
      .get(`/returns/${id}`)
      .then((res) => setRet(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load return request'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStatusChange(nextStatus) {
    setActionError('');
    if (nextStatus === 'Rejected' && !rejectionReason.trim()) {
      setActionError('Rejection reason is required');
      return;
    }

    const confirmed = window.confirm(`Change this return request to ${nextStatus}?`);
    if (!confirmed) return;

    setUpdating(true);
    try {
      const res = await axiosClient.patch(`/admin/returns/${id}/status`, {
        status: nextStatus,
        note,
        rejectionReason: nextStatus === 'Rejected' ? rejectionReason : '',
      });
      setRet(res.data);
      setNote('');
      setRejectionReason('');
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  }

  if (loading) return <div className="container">Loading return request...</div>;
  if (error) {
    return (
      <div className="container">
        <FormError message={error} />
        <Link to="/admin">← Back to Admin Dashboard</Link>
      </div>
    );
  }

  const allowedNext = NEXT_STATUSES[ret.status] || [];

  return (
    <div className="container">
      <Link to="/admin" style={{ fontSize: '0.9rem', color: '#2563eb' }}>
        ← Back to Admin Dashboard
      </Link>

      <div
        style={{
          marginTop: '0.75rem',
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>{ret.product?.name}</h1>
          <StatusBadge status={ret.status} />
        </div>
        <p style={{ color: '#475569', marginTop: '0.25rem' }}>
          Customer: <strong>{ret.user?.name}</strong> ({ret.user?.email}) • Order {ret.order?.orderNumber}
        </p>
        <p style={{ marginTop: '0.5rem' }}>
          <strong>Resolution:</strong> {ret.resolution}
          {ret.exchangeFor ? ` (Exchange for: ${ret.exchangeFor})` : ''} • <strong>Reason:</strong> {ret.reason}
        </p>
        <p style={{ marginTop: '0.25rem', color: '#334155' }}>
          <strong>Description:</strong> {ret.description}
        </p>

        {allowedNext.length > 0 && (
          <div
            style={{
              marginTop: '1.25rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid #e2e8f0',
            }}
          >
            <h3>Update Status</h3>
            <FormError message={actionError} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional internal/customer note..."
                style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />

              {allowedNext.includes('Rejected') && (
                <input
                  type="text"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Rejection reason (required if rejecting)"
                  style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              )}

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {allowedNext.map((nextStatus) => (
                  <button
                    key={nextStatus}
                    disabled={updating}
                    onClick={() => handleStatusChange(nextStatus)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#fff',
                      fontWeight: 600,
                      backgroundColor: nextStatus === 'Rejected' ? '#dc2626' : '#2563eb',
                    }}
                  >
                    {nextStatus === 'Approved'
                      ? 'Approve'
                      : nextStatus === 'Rejected'
                      ? 'Reject'
                      : `Mark ${nextStatus}`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <h3 style={{ marginTop: '1.5rem' }}>Status Timeline</h3>
        <Timeline history={ret.statusHistory} />
      </div>
    </div>
  );
}
