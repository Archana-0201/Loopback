import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';
import StatusBadge from '../../components/StatusBadge';
import Timeline from '../../components/Timeline';

export default function ReturnDetailPage() {
  const { id } = useParams();
  const [ret, setRet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient
      .get(`/returns/${id}`)
      .then((res) => setRet(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load return request'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container">Loading return details...</div>;
  if (error) {
    return (
      <div className="container">
        <FormError message={error} />
        <Link to="/returns">← Back to My Returns</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/returns" style={{ fontSize: '0.9rem', color: '#2563eb' }}>
        ← Back to My Returns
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
          Order {ret.order?.orderNumber} • Resolution: <strong>{ret.resolution}</strong>
          {ret.exchangeFor ? ` (Exchange for: ${ret.exchangeFor})` : ''}
        </p>
        <p style={{ marginTop: '0.75rem' }}>
          <strong>Reason:</strong> {ret.reason}
        </p>
        <p style={{ marginTop: '0.25rem', color: '#334155' }}>
          <strong>Description:</strong> {ret.description}
        </p>

        {ret.status === 'Rejected' && ret.rejectionReason && (
          <div
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1rem',
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '6px',
              color: '#991b1b',
            }}
          >
            <strong>Rejection Reason:</strong> {ret.rejectionReason}
          </div>
        )}

        <h3 style={{ marginTop: '1.5rem' }}>Status Timeline</h3>
        <Timeline history={ret.statusHistory} />
      </div>
    </div>
  );
}
