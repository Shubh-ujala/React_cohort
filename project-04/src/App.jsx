import { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState(5);
  const increase = () => {
    // not so good!
    setValue(value+1);
  };
  const decrement = () =>  {
    // not so good
    setValue(value - 1);
  }
  return (
    <>
      <div>
        <h1>Value: {value}</h1>
        <div style={{display:"flex", gap:'10px', justifyContent:"center"}}>
          <button onClick={increase}>✅</button>
        <button onClick={decrement}>📉</button>
        </div>
      </div>
    </>
  );
}

export default App;
