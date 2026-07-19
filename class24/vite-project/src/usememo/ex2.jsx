

import { useState, useMemo } from "react"

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);


  // mock products
  const products = [
    "LAPTOP",
    "MOUSE",
    "KEYBOARD",
    "PEN",
    "PENCIL",
    "TV",
    "Washing Machine"
  ];



  // logic to filter the products, filter only whne search changes
  const filteredProducts = useMemo(() => {
    console.log("Filitering the products");
    return products.filter(product =>
      product.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])


  return (
    <div>
      <input
        placeholder="Search Products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => setCount(count + 1)}>
        Count {count}
      </button>

      {filteredProducts.map(product => (
        <p>{product}</p>
      ))}
    </div>
  )

}


export default App