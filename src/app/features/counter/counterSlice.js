import { createSlice } from "@reduxjs/toolkit";

export const createslice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increament: (state) => {
      state.value += 1;
    },
    decreament: (state) => {
      state.value -= 1;
    },
  },
});

export const { increament, decreament } = createslice.actions;
export default createslice.reducer;
