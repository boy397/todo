import React from 'react';
import { Layout } from 'lucide-react';

export default function Header({ title, setFilter, currentFilter }) {
  const filters = [
    { id: 'all', label: 'All Tasks' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' }
  ];

  return (
    <nav className="glass" style={{
      padding: '1rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      position: 'sticky',
      top: '1rem',
      zIndex: 100
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            padding: '8px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Layout size={24} color="white" />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{title}</h1>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                background: currentFilter === f.id ? 'var(--primary)' : 'transparent',
                color: currentFilter === f.id ? 'white' : 'var(--text-muted)',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}