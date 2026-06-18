//average using reduse
const grades = [85, 90, 78, 92, 88];

function getAverage(arr) {
  if (arr.length === 0) return 0; // handle empty array
  
  const sum = arr.reduce((acc, grade) => acc + grade, 0);
  return sum / arr.length;
}

// Test
const averageGrade = getAverage(grades);
console.log('Average grade:', averageGrade); // 86.6