import React from 'react';
import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{
      padding: '2rem 0',
      marginTop: 'auto',
      borderTop: '1px solid var(--glass-border)',
      textAlign: 'center'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        color: 'var(--text-muted)',
        fontSize: '0.9rem'
      }}>
        <span>Crafted with</span>
        <Heart size={16} fill="var(--danger)" color="var(--danger)" />
        <span>for your productivity</span>
      </div>
      <p style={{
        marginTop: '0.5rem',
        fontSize: '0.8rem',
        color: 'rgba(255, 255, 255, 0.2)'
      }}>
        &copy; {new Date().getFullYear()} Quest Todos. All rights reserved.
      </p>
    </footer>
  );
};
