
// map()... used to transform each item and return the new array

function App() {

  const products: string[] = ["Laptop", "mobile", "desktop"];

  const prices: number[] = [1000, 2000, 3000]
  const discountePrice = prices.map(price => price * 0.9)

  const students = [
    {id: 1, name: "venkat", active: true},
    {id: 2, name: "RAM", active: true},
    {id: 3, name: "shyam", active: false}
  ]

  // i wanted to filter the active students
  const activeStudents = students.filter(
    student => student.active
  )

  return (
    <div>
      {/* ex1 */}
      <h1>Products are: </h1>
      {products.map((product) => (
        <p>{product}</p>
      ))}

      {/* ex2 */}
      <h1>Discounted Prices are: </h1>
      {discountePrice.map((price) => (
        <p>Rs. {price}</p>
      ))}

      {/* ex3 */}
      <h2>Active Students are: </h2>
      {activeStudents.map(activeStudent => (
        <p>{activeStudent.name}</p>
      ))}
    </div>
  )

}

export default App