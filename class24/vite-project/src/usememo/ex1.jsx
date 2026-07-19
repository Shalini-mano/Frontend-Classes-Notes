// useMemo used to cache or momoizes the result of the calculation.. 
// UseMemo going to prevent react from recalculating expesnive 
// operations on every render

import { useState, useMemo } from "react"



function App() {
  const [number, setNumber] = useState(4);
  const [count, setCount] = useState(0);


  function expensiveCalculation(num) {
    console.log("Running expensive calculation");
    let result = 0;
    for(let i = 0; i<1000; i++){
      result += num;
    }
    return result

  }

  const total = useMemo(() => { 
    return expensiveCalculation(number)
  }, [number]);


  return (
    <div>
      <h2>Total: {total}</h2>

      <input 
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />

      <button onClick={() => setCount(count + 1)}>
        Increase {count}
      </button>

    </div>
  )

}


export default App
