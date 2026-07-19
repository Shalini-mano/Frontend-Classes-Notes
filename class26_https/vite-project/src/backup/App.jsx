function App() {


  // employee object to send

  const addEmployee = () => {



    fetch("https://jsonplaceholder.typicode.com/users/10", {

      // http method
      method: "DELETE",

    })

      // convert the response to json
      .then((response) => response.json())

      .then((data) => {
        console.log("DELETED");
      })

      .catch((error) => console.log(error))

  }



  return (
    <button onClick={addEmployee}>dELETE</button>
  )

}


export default App



// if we are doing an api call, we have use useEffect hook