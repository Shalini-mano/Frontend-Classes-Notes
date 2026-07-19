
import { useEffect, useState } from "react";
import axios from "axios"


function App() {

  // state used to store the data coming from the API
  const [users, setUsers] = useState([]);


  useEffect(() => {

    // fetch the users when the component loadds

    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
        console.log(response.data)
      })

  }, [])

  return (
    <div>
      <h2>Users list:</h2>
        {users.map((user) => (
          <div key={user.id}>
            <p>Name:  {user.name}</p>
            <p>Eamil: {user.email}</p>
            <p>username: {user.username}</p>
            <p>Website is: {user.website}</p>
            <hr />
          </div>
        ))}
    </div>
  )

}


export default App