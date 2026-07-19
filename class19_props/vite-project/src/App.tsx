import Child from "./Child"


function App() {

  const address1 = {
    city: "bangalore",
    state: "Karnataka",
    country: "INDIA"
  }

    const address2 = {
    city: "chennai",
    state: "Tamilnadu",
    country: "INDIA"
  }


  return (

    <>
    
      <Child skills={["HTML", "CSS", "Javascript"]} address = {address1}/>
      <Child skills={["TS", "React", "Angular"]} address={address2}/>

    </>
  )



}


export default App