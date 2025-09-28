// destructuring.js
const coords = [10, 20, 30];
const [x, y, z = 0] = coords;
console.log(x, y, z);

const [first,, third] = coords;
console.log(first, third);

const user = {
  id: 1,
  name: 'Ada',
  profile: { age: 28, location: 'London' }
};
const { name, profile: { age }, nickname = 'NoNick' } = user;
console.log(name, age, nickname);

function greet({ name, profile: { location } }) {
  return `Hello ${name} from ${location}`;
}
console.log(greet(user));
