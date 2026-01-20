import { createSelector } from '@reduxjs/toolkit';

export const selectTodoList = (state) => state.todo.todoList;
export const selectFilters = (state) => state.todo.filters;

export const selectFilteredTodos = createSelector(
  [selectTodoList, selectFilters], 
  (todoList, filters) => {
    const { search, status, priority } = filters;
    
    return todoList.filter((todo) => {
      if (search && !todo.name.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (status.toLowerCase() === 'completed' && !todo.completed) {
        return false;
      }
      if (status.toLowerCase() === 'todo' && todo.completed) {
        return false;
      }
      if (priority.length && !priority.includes(todo.priority)) {
        return false;
      }
      return true;
    });
  }
)
