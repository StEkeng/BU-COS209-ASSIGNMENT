// variables.js
if (true) {
  var x = 'var variable';
}
console.log('x (var):', x);

if (true) {
  let y = 'let variable';
  const z = 'const variable';
  console.log('inside block:', y, z);
}
const person = { name: 'Ada' };
person.name = 'Grace';
console.log('person:', person);
