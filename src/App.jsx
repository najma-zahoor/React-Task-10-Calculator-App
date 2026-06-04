import { useState } from "react";
import "./App.css";
function App() {
  const [display, setDisplay] = useState("");
  const handleClick = (value) => {
    setDisplay((prev) => prev + value);
  };

  const clearAll = () => {
    setDisplay("");
  };

  const calculateResult = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch (error) {
      setDisplay("Error");
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>Calculator</h1>

        <div className="display">{display || "0"}</div>

        <div className="buttons">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
            <button key={num} onClick={() => handleClick(num)}>
              {num}
            </button>
          ))}
          <button onClick={() => handleClick("+")}>+</button>
          <button onClick={() => handleClick("-")}>-</button>
          <button onClick={() => handleClick("*")}>*</button>
          <button onClick={() => handleClick("/")}>/</button>
          <button className="equal" onClick={calculateResult}>
            =
          </button>

          <button className="clear" onClick={clearAll}>
            C
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;