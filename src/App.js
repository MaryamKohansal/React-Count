import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  function handleMove() {
    setCount((prev) => prev + 1);
  }

  function handleBack() {
    setCount((prev) => prev - 1);
  }

  function handleReset() {
    setCount(0);
  }
  return (
    <div className="count-box">
      <div className="name-counter">
        <h1>Count</h1>
      </div>

      <span
        className="spn-counter"
        style={{ color: count > 0 ? "green" : count < 0 ? "red" : "black" }}
      >
        {count}
      </span>

      <div className="btns">
        <button onClick={handleBack}>-1</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleMove}>+1</button>
      </div>
    </div>
  );
}
