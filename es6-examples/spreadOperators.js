// spreadOperators.js
const a = [1,2,3];
const b = [0, ...a, 4];
console.log('b:', b);

const copy = [...a];
console.log('copy equals a but different reference:', copy, copy === a);

const base = { name: 'Ada', lang: 'JS' };
const extended = { ...base, lang: 'TS', year: 2025 };
console.log('extended:', extended);

function sum(...numbers) {
  return numbers.reduce((s, n) => s + n, 0);
}
console.log('sum:', sum(1,2,3,4));
