// convert to Impure version 
let total = 0;
function addToTotal(num) {
  total += num; // modifies outside variable = impure
}

// Task 1: Pure version
function addPure(currentTotal, num) {
  return currentTotal + num; // only uses params, no side effects
}

// Test
const newTotal = addPure(10, 5);  
console.log('Pure function result:', newTotal); // 15

// Check that nothing outside changed
console.log('Original total still:', total); // 0