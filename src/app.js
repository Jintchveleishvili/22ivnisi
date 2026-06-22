class Plane {
  speed;
  material;
  constructor(speed, material) {
    this.speed = speed;
    this.material = material;
  }
  fly() {
    // console.log(`cghfckvljvvh of ${this.material}`);
    if (this.material === "iron") {
      this.speed = this.speed + 500;
      console.log(this.speed);
    } else {
      this.speed = this.speed + 1000;
      console.log(this.speed);
    }
  }
}

const plane1 = new Plane(0, "iron");
console.log(plane1);

const plane2 = new Plane(0, "copper");
console.log(plane2);

const plane3 = new Plane(0, "copper");

console.log(plane3.fly());
console.log(plane1.material);
console.log(plane2.speed);

plane1.fly();
plane2.fly();
plane3.fly();

class Person {
  name;
  age;
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const man1 = new Person('giorgi', 26);
const man2 = new Person('zura', 24);
const man3 = new Person('gio', 34);

console.log(man1.age);
console.log(man2.name);
console.log(man3.age, man3.name);
