

import Home from "./swiggy/Home"

function App() {

  const order = {
    orderId: "ORD-12345",
    customer: "Venkat",
    product: "Iphone",
    price: 72000,
    status: "Out of Delivery"
  }


  return (
    <>
      <Home order = {order} />
    </>
  )


}


export default App