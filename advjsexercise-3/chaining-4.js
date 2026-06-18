//filter map reduce chaining
const products = [
  { name: "Book", price: 200 },
  { name: "Pen", price: 30 },
  { name: "Laptop", price: 50000 },
  { name: "Bag", price: 700 }
];

// 1: Filter products > 500
// 2: Apply 10% discount with map  
// 3: Sum everything with reduce
const finalTotal = products
  .filter(product => product.price > 500)        // Laptop, Bag
  .map(product => product.price * 0.9)           // 45000, 630
  .reduce((sum, price) => sum + price, 0);       // 45630

console.log('Final total after discount:', finalTotal); // 45630