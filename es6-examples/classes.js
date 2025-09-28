// classes.js
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
  get isAdult() {
    return this.age >= 18;
  }
}
class Student extends Person {
  constructor(firstName, lastName, age, major) {
    super(firstName, lastName, age);
    this.major = major;
  }
  study(hours = 1) {
    return `${this.fullName()} studies for ${hours} hour(s) in ${this.major}.`;
  }
}
const s = new Student('Ada', 'Lovelace', 28, 'Computer Science');
console.log(s.fullName());
console.log(s.isAdult);
console.log(s.study(3));
