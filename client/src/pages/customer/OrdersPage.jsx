import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient
      .get('/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading orders...</div>;

  return (
    <div className="container">
      <h1>My Orders</h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Select an order to view items and check return eligibility.
      </p>
      <FormError message={error} />
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.map((order) => (
            <div
              key={order._id}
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
                <h3 style={{ marginBottom: '0.25rem' }}>{order.orderNumber}</h3>
                <p style={{ fontSize: '0.85rem', color: '#475569' }}>
                  Ordered on {new Date(order.orderDate).toLocaleDateString('en-IN')} • {order.items.length} item(s) • ₹{order.totalAmount}
                </p>
              </div>
              <Link
                to={`/orders/${order._id}`}
                style={{
                  padding: '0.45rem 0.9rem',
                  background: '#2563eb',
                  color: '#fff',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                }}
              >
                View Order
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
