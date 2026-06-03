import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from './todosSlice.js';

function TodoForm() {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = description.trim();
    if (!text) {
      return;
    }
    dispatch(addTodo(text));
    setDescription('');
  };

  return (
    <section className="todo-form">
      <h2>Ajouter une tâche</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={description}
          placeholder="Nouvelle tâche..."
          onChange={(event) => setDescription(event.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>
    </section>
  );
}

export default TodoForm;
