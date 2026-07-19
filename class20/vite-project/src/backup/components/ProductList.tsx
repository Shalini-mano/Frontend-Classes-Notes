
import "./Product.css"
import ProductCard from "./ProductCard";

interface Product {
    name: string;
    price: number;
    image: string
}

function ProductList() {

    // like api response
    const products: Product[] = [
        {
           
            name: "iphone 15 pro",
            price: 7999,
            image: "https://m.media-amazon.com/images/I/61ULimPWODL._AC_UY327_FMwebp_QL65_.jpg"
        },

        {
           
            name: "AC",
            price: 17999,
            image: "https://m.media-amazon.com/images/I/317T88i-HOL._SX342_SY445_QL70_FMwebp_.jpg"
        },
          {
           
            name: "iphone 15 pro",
            price: 7999,
            image: "https://m.media-amazon.com/images/I/61ULimPWODL._AC_UY327_FMwebp_QL65_.jpg"
        },

        {
           
            name: "AC",
            price: 17999,
            image: "https://m.media-amazon.com/images/I/317T88i-HOL._SX342_SY445_QL70_FMwebp_.jpg"
        },
          {
           
            name: "iphone 15 pro",
            price: 7999,
            image: "https://m.media-amazon.com/images/I/61ULimPWODL._AC_UY327_FMwebp_QL65_.jpg"
        },

        {
           
            name: "AC",
            price: 17999,
            image: "https://m.media-amazon.com/images/I/317T88i-HOL._SX342_SY445_QL70_FMwebp_.jpg"
        },
          {
           
            name: "iphone 15 pro",
            price: 7999,
            image: "https://m.media-amazon.com/images/I/61ULimPWODL._AC_UY327_FMwebp_QL65_.jpg"
        },

        {
           
            name: "AC",
            price: 17999,
            image: "https://m.media-amazon.com/images/I/317T88i-HOL._SX342_SY445_QL70_FMwebp_.jpg"
        }
        
    ]

    return (
        <>
           <div className="container">
                <h2>Product List Page</h2>

                <div className="flex-container">
                    {products.map((product) => (
                        <ProductCard
                            name = {product.name}
                            price = {product.price}
                            image = {product.image}
                        />
                    ))}

                </div>
           </div>
        </>
    )

}

export default ProductList