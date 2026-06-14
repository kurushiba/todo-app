import { useState } from 'react';
import './App.css';
import TodoList from './components/TodoList';

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type FilterType = 'active' | 'completed' | 'all';

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Reactの勉強をする', completed: false },
    { id: 2, text: 'ToDoアプリを完成させる', completed: false },
  ]);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<FilterType>('active');

  const addTodo = () => {
    const text = input.trim();
    if (!text) {
      setError('タスクを入力してください');
      return;
    }
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setInput('');
    setError('');
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const getFilteredTodos = () => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed);
    if (filter === 'completed') return todos.filter((todo) => todo.completed);
    return todos;
  };

  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app">
      <h1>ToDoアプリ</h1>
      <div className="todo-form">
        <label htmlFor="todo-input" className="form-label">
          新しいタスク
        </label>
        <input
          type="text"
          id="todo-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="新しいToDoを入力"
          className="todo-input"
        />
        <button className="add-button" onClick={addTodo}>
          追加
        </button>
        {error && <p className="error-message">{error}</p>}
      </div>
      <div className="filter-buttons">
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          未完了 ({activeCount})
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          完了 ({completedCount})
        </button>
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          すべて ({todos.length})
        </button>
      </div>
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;
