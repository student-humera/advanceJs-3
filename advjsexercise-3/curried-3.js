//curried discount function
// Curried function: returns another function
const applyDiscount = rate => price => price - (price * rate);

// Create a specialized function with 10% discount
const apply10 = applyDiscount(0.1);

// Test
console.log('200 with 10% off:', apply10(200)); // 180
console.log('500 with 10% off:', apply10(500)); // 450

// Bonus: Create 20% discount function
const apply20 = applyDiscount(0.2);
console.log('200 with 20% off:', apply20(200)); // 160

// Alternative using .bind() - partial application
function discountCalc(rate, price) {
  return price - (price * rate);
}
const apply10Bind = discountCalc.bind(null, 0.1);
console.log('Using bind - 200 with 10% off:', apply10Bind(200)); // 180