import React from 'react';
import { Trash2, CheckCircle, Circle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const TodoItem = ({ todo, onDelete, onToggle }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.01 }}
      className="glass"
      style={{
        padding: '1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem',
        transition: 'all 0.3s ease',
        background: todo.completed ? 'rgba(34, 197, 94, 0.1)' : 'var(--card-bg)'
      }}
    >
      <button
        onClick={() => onToggle(todo)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: todo.completed ? 'var(--success)' : 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          padding: '4px'
        }}
      >
        {todo.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
      </button>

      <div style={{ flex: 1 }}>
        <h4 style={{
          fontSize: '1.1rem',
          fontWeight: '600',
          marginBottom: '4px',
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? 'var(--text-muted)' : 'var(--text-main)',
          transition: 'all 0.3s ease'
        }}>
          {todo.title}
        </h4>
        <p style={{
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          lineHeight: '1.4'
        }}>
          {todo.desc}
        </p>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          marginTop: '8px',
          fontSize: '0.75rem',
          color: 'rgba(255, 255, 255, 0.3)'
        }}>
          <Clock size={12} />
          <span>{new Date(todo.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      <button
        className="btn-delete"
        onClick={() => onDelete(todo)}
        style={{
          background: 'rgba(239, 68, 68, 0.1)',
          color: 'var(--danger)',
          border: 'none',
          padding: '10px',
          borderRadius: '10px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Trash2 size={20} />
      </button>
    </motion.div>
  );
};
