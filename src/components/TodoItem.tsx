'use client';

import React from 'react';
import { Trash2, CheckCircle, Circle, Edit2 } from 'lucide-react';

interface TodoItemProps {
  todo: {
    id: string;
    text: string;
    completed: boolean;
  };
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div 
        className={`checkbox ${todo.completed ? 'checked' : ''}`} 
        onClick={() => onToggle(todo.id)}
      >
        {todo.completed && <CheckCircle size={16} color="white" />}
      </div>
      
      <span className="todo-text">{todo.text}</span>
      
      <div className="item-actions">
        <button className="btn-icon" onClick={() => onDelete(todo.id)}>
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
