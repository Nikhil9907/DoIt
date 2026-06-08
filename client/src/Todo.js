import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Todo.css';

function Todo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const token = localStorage.getItem('token');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await axios.get('http://localhost:5001/api/todos', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTodos(response.data);
  };

  const addTodo = async () => {
    if (!text) return;
    const response = await axios.post('http://localhost:5001/api/todos',
      { text },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTodos([...todos, response.data]);
    setText('');
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5001/api/todos/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTodos(todos.filter(todo => todo._id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo._id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  const startEdit = (todo) => {
  setEditId(todo._id);
  setEditText(todo.text);
};

const saveEdit = async (id) => {
  await axios.put(`http://localhost:5001/api/todos/${id}`,
    { text: editText },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  setTodos(todos.map(todo =>
    todo._id === id ? { ...todo, text: editText } : todo
  ));
  setEditId(null);
  setEditText('');
};
const clearCompleted = () => {
  const completedIds = todos
    .filter(todo => todo.completed)
    .map(todo => todo._id);

  completedIds.forEach(id => deleteTodo(id));
};

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  return (
    <div className="todo-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
  <h2 style={{ margin: 0 }}>My Todos
    <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal', marginLeft: '8px' }}>
      {todos.filter(todo => !todo.completed).length} remaining
    </span>
  </h2>
  {todos.some(todo => todo.completed) && (
    <button className="clear-btn" onClick={clearCompleted}>
      Clear Completed
    </button>
  )}
</div>

      <div className="todo-input-row">
        <input
          type="text"
          placeholder="Add a new todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
  {todos.map(todo => (
    <li key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {editId === todo._id ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{ flex: 1, padding: '6px', borderRadius: '8px', border: '1px solid #6c5ce7', outline: 'none' }}
          />
          <button className="save-btn" onClick={() => saveEdit(todo._id)}>💾</button>
        </>
      ) : (
        <>
          <span onClick={() => toggleComplete(todo._id)} style={{ cursor: 'pointer' }}>
            {todo.completed ? '✅' : '⬜'} {todo.text}
          </span>
          <div>
            <button className="edit-btn" onClick={() => startEdit(todo)}>✏️</button>
            <button className="delete-btn" onClick={() => deleteTodo(todo._id)}>🗑️</button>
          </div>
        </>
      )}
    </li>
  ))}
</ul>
    </div>
  );
}

export default Todo;