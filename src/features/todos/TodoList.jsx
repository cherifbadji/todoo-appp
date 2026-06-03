import { useSelector, useDispatch } from 'react-redux';
import { selectVisibleTodos, selectFilter, setFilter, toggleDone, updateTodo } from './todosSlice.js';
import TodoItem from './TodoItem.jsx';

function TodoList() {
  const todos = useSelector(selectVisibleTodos);
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();

  return (
    <section className="todo-list">
      <div className="todo-list-header">
        <h2>Liste des tâches</h2>
        <div className="filter-buttons">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => dispatch(setFilter('all'))}>
            Toutes
          </button>
          <button className={filter === 'todo' ? 'active' : ''} onClick={() => dispatch(setFilter('todo'))}>
            À faire
          </button>
          <button className={filter === 'done' ? 'active' : ''} onClick={() => dispatch(setFilter('done'))}>
            Faîtes
          </button>
        </div>
      </div>
      {todos.length === 0 ? (
        <p className="empty-state">Aucune tâche à afficher.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={(id) => dispatch(toggleDone(id))}
              onSave={(id, description) => dispatch(updateTodo({ id, description }))}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoList;
