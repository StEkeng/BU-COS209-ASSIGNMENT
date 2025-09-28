// arrowFunctions.js
const add = (a, b) => a + b;
console.log('add(2,3)=', add(2, 3));

const square = x => x * x;
console.log('square(5)=', square(5));

function Counter() {
  this.count = 0;
  this.incrementLater = function() {
    setTimeout(() => {
      this.count += 1;
      console.log('count after increment:', this.count);
    }, 100);
  };
}
const c = new Counter();
c.incrementLater();
