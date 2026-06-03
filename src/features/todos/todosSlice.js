import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [],
  filter: 'all',
  nextId: 1
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo(state, action) {
      state.todos.push({
        id: state.nextId,
        description: action.payload,
        isDone: false
      });
      state.nextId += 1;
    },
    toggleDone(state, action) {
      const todo = state.todos.find((item) => item.id === action.payload);
      if (todo) {
        todo.isDone = !todo.isDone;
      }
    },
    updateTodo(state, action) {
      const { id, description } = action.payload;
      const todo = state.todos.find((item) => item.id === id);
      if (todo) {
        todo.description = description;
      }
    },
    setFilter(state, action) {
      state.filter = action.payload;
    }
  }
});

export const { addTodo, toggleDone, updateTodo, setFilter } = todosSlice.actions;

export const selectTodos = (state) => state.todos.todos;
export const selectFilter = (state) => state.todos.filter;
export const selectVisibleTodos = (state) => {
  const filter = state.todos.filter;
  if (filter === 'done') {
    return state.todos.todos.filter((todo) => todo.isDone);
  }
  if (filter === 'todo') {
    return state.todos.todos.filter((todo) => !todo.isDone);
  }
  return state.todos.todos;
};

export default todosSlice.reducer;
