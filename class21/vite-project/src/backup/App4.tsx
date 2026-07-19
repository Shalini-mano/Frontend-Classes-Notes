
interface Product {
  id: number;
  name: string;
  price: number;
  image: string
}

function App() {
  const products: Product[] = [
    {
      id: 1, 
      name: "Laptop",
      price: 35000,
      image: "https://m.media-amazon.com/images/I/71DZqJsOgFL._AC_UY327_FMwebp_QL65_.jpg"
    },

     {
      id: 2, 
      name: "Laptop",
      price: 35000,
      image: "https://m.media-amazon.com/images/I/71DZqJsOgFL._AC_UY327_FMwebp_QL65_.jpg"
    },

     {
      id: 3, 
      name: "Laptop",
      price: 35000,
      image: "https://m.media-amazon.com/images/I/71DZqJsOgFL._AC_UY327_FMwebp_QL65_.jpg"
    },

  ];

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <img src= {product.image} width="150" />
          <h3>{product.name}</h3>
          <p>Rs: {product.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}

export default App