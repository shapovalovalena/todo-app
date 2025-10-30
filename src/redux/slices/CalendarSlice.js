import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedDate: new Date(),
};

const CalendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    setDate: (state, action) => {
      state.selectedDate = action.payload;
    },
  },
});

export const { setDate } = CalendarSlice.actions;
export default CalendarSlice.reducer;
