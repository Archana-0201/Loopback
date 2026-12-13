import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';

const RESOLUTIONS = ['Refund', 'Exchange', 'Replacement'];
const REASONS = ['Damaged', 'Defective', 'Wrong item', 'Size or fit', 'Not as described', 'Other'];

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeItemId, setActiveItemId] = useState(null);
  const [resolution, setResolution] = useState('Refund');
  const [exchangeFor, setExchangeFor] = useState('');
  const [reason, setReason] = useState('Damaged');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    axiosClient
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load order'))
      .finally(() => setLoading(false));
  }, [id]);

  function openForm(itemId) {
    setActiveItemId(itemId);
    setResolution('Refund');
    setExchangeFor('');
    setReason('Damaged');
    setDescription('');
    setFormError('');
    setSuccessMsg('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    const trimmed = description.trim();
    if (trimmed.length < 10 || trimmed.length > 500) {
      setFormError('Description must be between 10 and 500 characters');
      return;
    }
    if (resolution === 'Exchange' && !exchangeFor.trim()) {
      setFormError('Please specify the desired size or colour for exchange');
      return;
    }

    setSubmitting(true);
    try {
      await axiosClient.post('/returns', {
        orderId: order._id,
        orderItemId: activeItemId,
        resolution,
        reason,
        description: trimmed,
        exchangeFor: resolution === 'Exchange' ? exchangeFor.trim() : '',
      });
      const refreshedOrder = await axiosClient.get(`/orders/${id}`);
      setOrder(refreshedOrder.data);
      setActiveItemId(null);
      setSuccessMsg('Return request submitted successfully.');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to submit return request');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="container">Loading order details...</div>;
  if (error) {
    return (
      <div className="container">
        <FormError message={error} />
        <Link to="/orders">← Back to Orders</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/orders" style={{ fontSize: '0.9rem', color: '#2563eb' }}>
        ← Back to Orders
      </Link>
      <h1 style={{ marginTop: '0.5rem' }}>Order {order.orderNumber}</h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Order Date: {new Date(order.orderDate).toLocaleDateString('en-IN')} • Total: ₹{order.totalAmount}
      </p>

      {successMsg && (
        <div
          style={{
            background: '#dcfce7',
            color: '#166534',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            padding: '0.75rem 1rem',
            marginBottom: '1rem',
          }}
        >
          {successMsg}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {order.items.map((item) => (
          <div
            key={item._id}
            style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '1rem 1.25rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3>{item.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#475569' }}>
                  Variant: {item.variant} • Qty: {item.quantity} • Price: ₹{item.price}
                </p>
              </div>
              <span
                style={{
                  fontSize: '0.8rem',
                  padding: '0.25rem 0.6rem',
                  borderRadius: '999px',
                  background: item.eligibility?.eligible ? '#dcfce7' : '#fee2e2',
                  color: item.eligibility?.eligible ? '#166534' : '#991b1b',
                }}
              >
                {item.eligibility?.eligible ? 'Eligible for Return' : item.eligibility?.reason}
              </span>
            </div>

            {item.eligibility?.deadline && (
              <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.5rem' }}>
                Return deadline: {new Date(item.eligibility.deadline).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
              </p>
            )}

            {item.eligibility?.eligible && activeItemId !== item._id && (
              <button
                onClick={() => openForm(item._id)}
                style={{
                  marginTop: '0.75rem',
                  padding: '0.45rem 0.9rem',
                  background: '#2563eb',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                }}
              >
                Request Return
              </button>
            )}

            {activeItemId === item._id && (
              <form
                onSubmit={handleSubmit}
                style={{
                  marginTop: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <h4>Submit Return Request</h4>
                <FormError message={formError} />

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span>Resolution</span>
                  <select
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                    style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    {RESOLUTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                {resolution === 'Exchange' && (
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span>Exchange For (size / colour)</span>
                    <input
                      type="text"
                      value={exchangeFor}
                      onChange={(e) => setExchangeFor(e.target.value)}
                      placeholder="e.g. Size L / Navy"
                      required
                      style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    />
                  </label>
                )}

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span>Reason</span>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    {REASONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span>Description (10–500 characters)</span>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the issue with the item..."
                    required
                    style={{ padding: '0.45rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </label>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    {submitting ? 'Submitting...' : 'Submit Request'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveItemId(null)}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#e2e8f0',
                      color: '#0f172a',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
