//! function theory
//function sayHello(name, age) {
 //   console.log(`Hello, my name is ${name} and I am ${age} years old.`);
//}

//sayHello("Jahongir", 15);
//sayHello("Rustam", 50);
//sayHello("Patrick Jane", 110);

//return
//function CalculateNumber(a, b) {
//    let d = a + b;
//    return d;
//}
//console.log(CalculateNumber(1000, 20));

//!type of functions
// function declaration
// function expression
// arrow function

// 1. function declaration
//function sayHello() { console.log("Hello"); }
 // 2. function expression
// let calculateNumber = function(a, b) { return a + b; }
 // 3. arrow function
// let addNumber = () => {
    // logic
// }


// const engkatta = (a, b) => (a > b ? a : b);

// console.log(engkatta(2000, 20));

 function yuza(uzunlik, kenglik) {
  if (uzunlik > 0 && kenglik > 0) {
    return uzunlik * kenglik;
  } else {
    return "Noto'g'ri qiymat";
  }
}

console.log(yuza(7, 4));  
console.log(yuza(3, 6));