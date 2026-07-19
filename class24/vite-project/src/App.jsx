// // useRef..
// 1) store a value without re-rendering the Component 
// 2) access the DOM elements directly 

//useref...the component will not rerender, even if we change the value.. which will increase the performance 


import { useState } from "react";
import { useRef } from "react"

function App() {

  // -----------------------------------------------------------------------------
  // const [count, setCount] = useState(0);
  // console.log("Component is rendered");

  // const increase = () => {
  //   setCount(count + 1)
  // }

// --------------------------------------------------------------------------------------

const countRef = useRef(0);


  const increase = () => {
    countRef.current++;;
    console.log(countRef)
  }
  return (
    <>
      <h2>Count: {countRef.current}</h2>

      <button
        onClick={increase}
      > Increase </button>
    </>
  )

}

export default App



// state changes => component re-renders => ui updates