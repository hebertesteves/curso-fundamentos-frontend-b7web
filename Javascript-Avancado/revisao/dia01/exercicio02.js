const products = [
    { id: 1, name: "Mouse", price: 80, stock: 10 },
    { id: 2, name: "Teclado", price: 150, stock: 0 },
    { id: 3, name: "Monitor", price: 900, stock: 5 },
    { id: 4, name: "Headset", price: 200, stock: 3 },
    { id: 5, name: "Webcam", price: 120, stock: 8 }
];

const getAvailableProducts = (products, maxPrice) => products.filter(product => product.price <= maxPrice && product.stock > 0).map(product => product.name.trim());

console.log(getAvailableProducts(products, 200));
