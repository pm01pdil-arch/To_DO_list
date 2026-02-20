'use client';

import React from 'react';
import TodoItem from './TodoItem';
import { ClipboardList } from 'lucide-react';

interface TodoListProps {
    todos: Array<{
        id: string;
        text: string;
        completed: boolean;
    }>;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}
//comment

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
    if (todos.length === 0) {
        return (
            <div className="empty-state">
                <ClipboardList size={48} />
                <p>No tasks yet. Start by adding one above!</p>
            </div>
        );
    }

    if (1 == 1) {

    }

    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}
