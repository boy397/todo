import React from 'react';
import { TodoItem } from "./TodoItem";
import { AnimatePresence, motion } from 'framer-motion';
import { ListTodo } from 'lucide-react';

export const Todos = ({ todos, onDelete, onToggle, filter }) => {
  return (
    <div className="todos-container">
      <div className="section-header">
        <h3 className="section-title">
          {filter === 'all' ? 'All Missions' : filter.charAt(0).toUpperCase() + filter.slice(1) + ' Tasks'}
        </h3>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          {todos.length} {todos.length === 1 ? 'task' : 'tasks'} found
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence mode="popLayout">
          {todos.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass"
              style={{
                padding: '4rem 2rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                color: 'var(--text-muted)'
              }}
            >
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '20px',
                borderRadius: '50%',
                marginBottom: '1rem'
              }}>
                <ListTodo size={48} strokeWidth={1} />
              </div>
              <h4 style={{ color: 'var(--text-main)' }}>No tasks found</h4>
              <p>Looks like you're all caught up! Enjoy your free time or add a new mission.</p>
            </motion.div>
          ) : (
            todos.map((todo) => (
              <TodoItem 
                todo={todo} 
                key={todo.sno} 
                onDelete={onDelete} 
                onToggle={onToggle}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
