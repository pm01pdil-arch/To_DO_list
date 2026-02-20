'use client';

import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

interface AddTodoFormProps {
    onAdd: (text: string) => void;
}

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="input-group">
            <input
                type="text"
                placeholder="Add a new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                type="submit"
                className="btn-primary"
                style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', width: 'auto', padding: '0.6rem 1rem' }}
            >
                <PlusCircle size={20} />
                <span>Add</span>
            </button>
        </form>
    );
}
