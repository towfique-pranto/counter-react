import { useState } from "react";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };
  const handleDecrement = () => {
    if (count > 0) setCount((prev) => prev - 1);
  };

  return (
    <div className="flex flex-row w-full h-screen bg-gray-900 justify-center items-center">
      <div className="card bg-accent-content text-neutral-content w-60 rounded-4xl">
        <div className="card-body items-center text-center">
          <h1 className="card-title text-6xl py-3">{count}</h1>
          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={handleIncrement}>
              +
            </button>
            <button className="btn btn-error" onClick={handleDecrement}>
              -
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
