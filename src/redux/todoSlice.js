import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filters: {
    search: '',
    status: 'All',
    priority: []
  },
  todoList: []
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todoList.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.todoList.find((todo) => todo.id === action.payload);
      if (!todo) return;
      todo.completed = !todo.completed;
    },
    setFilterSearchTodo: (state, action) => {
      state.filters.search = action.payload;
    },
    setFilterStatusTodo: (state, action) => {
      state.filters.status = action.payload
    },
    setFilterPriorityTodo: (state, action) => {
      state.filters.priority = action.payload;
    }
  }
});

export const { addTodo, setFilterSearchTodo, setFilterStatusTodo, toggleTodo, setFilterPriorityTodo } = todoSlice.actions;
export default todoSlice.reducer;
