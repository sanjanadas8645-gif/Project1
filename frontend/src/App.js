import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState('');

  const fetchTodos = async () => {
    const response = await axios.get('http://localhost:3001/todos');
    setTodos(response.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

 
  const addTodo = async () => {
    if (newTodoText.trim() === '') return;

    await axios.post('http://localhost:3001/todos', {
      text: newTodoText,
    });

    setNewTodoText('');
    fetchTodos(); 
  };


const toggleCompleted = async (id, currentStatus) => {
  await axios.patch(`http://localhost:3001/todos/${id}`, {
    completed: !currentStatus,
  });
  fetchTodos();
};


const deleteTodo = async (id) => {
  await axios.delete(`http://localhost:3001/todos/${id}`);
  fetchTodos();
};


  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4">To-Do App</h1>

        <div className="flex mb-4">
          <input
            className="border border-gray-300 rounded px-3 py-2 flex-grow mr-2"
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Enter a new task"
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        <ul>
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center py-2 border-b"
            >
              <span
                onClick={() => toggleCompleted(todo._id, todo.completed)}
                className={`cursor-pointer ${
                  todo.completed ? 'line-through text-gray-500' : ''
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo._id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;