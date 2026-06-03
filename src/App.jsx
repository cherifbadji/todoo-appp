import TodoForm from './features/todos/TodoForm.jsx';
import TodoList from './features/todos/TodoList.jsx';

function App() {
  return (
    <div className="app-shell">
      <header>
        <h1>ToDo Redux</h1>
        <p>Ajouter, filtrer et modifier vos tâches.</p>
      </header>
      <main>
        <TodoForm />
        <TodoList />
      </main>
    </div>
  );
}

export default App;
