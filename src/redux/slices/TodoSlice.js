import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.list.push({
        id: Date.now(),
        text: action.payload.text,
        date: action.payload.date, 
        completed: false,
      });
    },
    deleteTodo: (state, action) => {
      state.list = state.list.filter(todo => todo.id !== action.payload);
    },
    editTodo: (state, action) => {
      const { id, text, date } = action.payload;
      const existingTodo = state.list.find(todo => todo.id === id);
      if (existingTodo) {
        existingTodo.text = text;
        existingTodo.date = date;
      }
    },
}});
export const { addTodo, deleteTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;
