// ternaryOperators.js
const score = 85;
const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'F';
console.log('grade:', grade);
const message = `You ${score >= 50 ? 'passed' : 'failed'} the test.`;
console.log(message);
