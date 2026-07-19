
import { useEffect, useState } from "react";


function App() {

  // state to store the users received from the API

  const [users, setUsers] = useState([]);

  // do an api call
  useEffect(() => {

    // fetch the data from the api

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response => response.json()))  // convert response into JSON
      .then((data) => { // store the JSON data into the state
        setUsers(data)
      })

      .catch((error) => console.log(error))


  }, []); //empty []..it should call only once..
  

  return (
    <div>
      <h2>Students List</h2>

      {
        users.map((user) => (
          <div>
            <p>Name is: {user.name}</p>
            <p>Email is: {user.email}</p>
            <hr />
          </div>
        ))
      }
    </div>
  )

}


export default App



// if we are doing an api call, we have use useEffect hook