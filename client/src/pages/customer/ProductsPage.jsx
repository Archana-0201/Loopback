import { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';
import FormError from '../../components/FormError';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient
      .get('/products')
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading products...</div>;

  return (
    <div className="container">
      <h1>Products</h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Catalog items and their return eligibility windows.
      </p>
      <FormError message={error} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1rem',
        }}
      >
        {products.map((p) => (
          <div
            key={p._id}
            style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <img
              src={p.imageUrl || 'https://placehold.co/400x300?text=Product'}
              alt={p.name}
              style={{ width: '100%', height: '160px', objectFit: 'cover' }}
            />
            <div style={{ padding: '1rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>
                {p.category}
              </span>
              <h3 style={{ margin: '0.25rem 0', fontSize: '1rem' }}>{p.name}</h3>
              <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '0.75rem' }}>
                {p.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>₹{p.price}</strong>
                <span
                  style={{
                    fontSize: '0.75rem',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '999px',
                    background: p.returnWindowDays > 0 ? '#dcfce7' : '#fee2e2',
                    color: p.returnWindowDays > 0 ? '#166534' : '#991b1b',
                  }}
                >
                  {p.returnWindowDays > 0 ? `${p.returnWindowDays}-day return` : 'Non-returnable'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
