import { useMemo, useState } from 'react';

function App() {
  const [newTask, setNewTask] = useState('');
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (event) => {
    event.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: trimmed,
        done: false,
        createdAt: Date.now(),
      },
    ]);
    setNewTask('');
  };

  const toggleDone = (id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const deleteTask = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setItems((prev) => prev.filter((item) => !item.done));
  };

  const filteredItems = useMemo(() => {
    if (filter === 'active') return items.filter((item) => !item.done);
    if (filter === 'completed') return items.filter((item) => item.done);
    return items;
  }, [items, filter]);

  const remaining = items.filter((item) => !item.done).length;

  return (
    <main className="app">
      <h1>React Todo App</h1>
      <form onSubmit={addTask} className="todo-form">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      {items.length === 0 ? (
        <p className="empty">No todos yet. Add your first task!</p>
      ) : (
        <>
          <div className="toolbar">
            <div className="filters">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'active' : ''}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilter('active')}
                className={filter === 'active' ? 'active' : ''}
              >
                Active
              </button>
              <button
                type="button"
                onClick={() => setFilter('completed')}
                className={filter === 'completed' ? 'active' : ''}
              >
                Completed
              </button>
            </div>
            <button type="button" onClick={clearCompleted} className="small">
              Clear completed
            </button>
          </div>

          <ul className="todo-list">
            {filteredItems.map((item) => (
              <li key={item.id} className={item.done ? 'done' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleDone(item.id)}
                  />
                  <span>{item.text}</span>
                </label>
                <button onClick={() => deleteTask(item.id)} aria-label={`Delete ${item.text}`}>
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <p className="status">{remaining} item(s) left</p>
        </>
      )}
    </main>
  );
}

export default App;
