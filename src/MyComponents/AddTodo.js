import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const AddTodo = ({ addTodo }) => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if (!title || !desc) {
            alert("Please provide both a title and description.");
            return;
        }
        addTodo(title, desc);
        setTitle("");
        setDesc("");
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass" 
            style={{ padding: '2rem' }}
        >
            <h3 style={{ marginBottom: '1.5rem', fontWeight: '700' }}>Create New Task</h3>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="title" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Task Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="input-premium"
                        id="title"
                        placeholder="What needs to be done?"
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="desc" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Description</label>
                    <textarea
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        className="input-premium"
                        id="desc"
                        rows="3"
                        placeholder="Add some details..."
                        style={{ resize: 'none' }}
                    />
                </div>

                <button type="submit" className="btn-premium" style={{ alignSelf: 'flex-start' }}>
                    <PlusCircle size={20} />
                    Add Task
                </button>
            </form>
        </motion.div>
    );
};
