


function App() {

  const name = "venkat"; //js variable 

  // normal javascript function, becuase function name is started with small letter
  function something() {
    alert("hello how are you")
  }

  const city = "bangalore";
  const age = 20;
  const value = null;
  const value1 = undefined;
  const isLoggedIn = false;


  return (
    // <div>
    //   <h1>Hello world</h1>
    //   <p>My name is {name}</p>
    // </div>
    <>
      <h1>Hello world</h1>
      <p>Hello india</p>
      <label htmlFor="name">Username:</label>
      <input type="text" placeholder="Enter your name" />
      <p>Hello my name is {name}</p>
      <button onClick={something}>Click me</button>

      <hr />

      City is: {city} <br></br>
      Age is: {age} <br></br>
      value is: {value} <br></br>
      value1 is: {value1} <br></br>
      Logged in is : {isLoggedIn ? <h1>Welcome User</h1> : <h1>Please log in</h1>} <br></br>
    </>


  )

}

export default App




