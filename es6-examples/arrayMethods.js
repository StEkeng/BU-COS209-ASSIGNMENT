// arrayMethods.js
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
console.log('doubled:', doubled);

const evens = nums.filter(n => n % 2 === 0);
console.log('evens:', evens);

const sum = nums.reduce((acc, n) => acc + n, 0);
console.log('sum:', sum);

const firstLarge = nums.find(n => n > 3);
console.log('first >3:', firstLarge);

const hasNegative = nums.some(n => n < 0);
console.log('has negative:', hasNegative);

const allPositive = nums.every(n => n > 0);
console.log('all positive:', allPositive);

nums.forEach((n, i) => console.log(`index ${i}: ${n}`));
