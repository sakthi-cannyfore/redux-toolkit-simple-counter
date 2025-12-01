import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increament,
  decreament,
} from "../app/features/counter/counterSlice.js";

const Counter = () => {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter.value);
  return (
    <div className="flex flex-col justify-center items-center">
      <h1>Counter value</h1>
      {counter}

      <button
        onClick={() => dispatch(increament())}
        className="border m-2 p-1 rounded-md hover:bg-green-300"
      >
        Increament
      </button>
      <button
        onClick={() => dispatch(decreament())}
        className="border m-2 p-1 rounded-md hover:bg-green-300"
      >
        decreament
      </button>
    </div>
  );
};

export default Counter;
