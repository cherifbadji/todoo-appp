import { useState } from 'react';

function TodoItem({ todo, onToggle, onSave }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.description);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    if (trimmed !== todo.description) {
      onSave(todo.id, trimmed);
    }
    setEditing(false);
  };

  return (
    <li className={`todo-item ${todo.isDone ? 'done' : ''}`}>
      <button className="todo-toggle" onClick={() => onToggle(todo.id)}>
        {todo.isDone ? '✔' : '◻'}
      </button>
      {editing ? (
        <input
          className="todo-edit"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && handleSave()}
        />
      ) : (
        <span>{todo.description}</span>
      )}
      <div className="todo-actions">
        {editing ? (
          <>
            <button onClick={handleSave}>Enregistrer</button>
            <button onClick={() => { setEditing(false); setValue(todo.description); }}>Annuler</button>
          </>
        ) : (
          <button onClick={() => setEditing(true)}>Modifier</button>
        )}
      </div>
    </li>
  );
}

export default TodoItem;
