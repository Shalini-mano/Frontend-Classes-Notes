let product = {
    id: 101, 
    title: 'iphone 15',
    price: 80000, 
    inStock: true,
    color: ["black", "blue"],
    specifications: {
        ram: "8gb",
        storage: "256gb"
    },
    reviews: [
        {
            user: "venkat",
            rating: 5
        }
    ]
};

console.log(product.title)
console.log(product.specifications.ram);
console.log(product.reviews[0].user)