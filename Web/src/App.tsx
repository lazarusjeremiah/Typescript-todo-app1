import React, { useState } from 'react';
import './App.css';

interface Todo {
  id: number;
  todo: string;
  isDone: boolean;
}

const App: React.FC = () => {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const handleAdd = () => {
    if (todo.trim()) {
      if (editId !== null) {
        setTodos(todos.map(t => t.id === editId ? { ...t, todo } : t));
        setEditId(null);
      } else {
        setTodos([...todos, { id: Date.now(), todo, isDone: false }]);
      }
      setTodo('');
    }
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleEdit = (id: number) => {
    const item = todos.find(t => t.id === id);
    if (item) {
      setTodo(item.todo);
      setEditId(id);
    }
  };

  const toggleDone = (id: number) => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, isDone: !t.isDone } : t
    ));
  };


  return (
    <div className="app">
      <h2>Todo List</h2>
      <div className="input">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Enter a todo"
        />
        <button onClick={handleAdd}>{editId ? 'Update' : 'Add'}</button>
      </div>

      <ul>
        {todos.map((t) => (
          <li key={t.id} className={t.isDone ? 'done' : ''}>
            <span>{t.todo}</span>
            <div className="buttons">
              <button onClick={() => toggleDone(t.id)}>✔</button>
              <button onClick={() => handleEdit(t.id)}>✏</button>
              <button onClick={() => handleDelete(t.id)}>🗑</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
