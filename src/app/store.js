import { configureStore } from "@reduxjs/toolkit";
import counterSLice from "./features/counter/counterSlice";
export const store = configureStore({
  reducer: {
    counter: counterSLice,
  },
});
