//Arrays in JS
const demoArray = [10, 20, "SivaReddy"];
console.log(demoArray);
//Literal Syntax
const productNames = ["Apple", "RealMe", "REdmi", "Poco"];
//Object syntax
let prices = new Array(10000, 20000, 25000, 5000);
//To get Values
console.log(productNames[2]);
for (const names of productNames) {
  console.log("Names of the products :" + names);
}
//For each method
//call back functions
let productDetails = productNames.forEach((value) => {
  console.log(value);
});
//To Add .PUSH for ending and unshift for beginning
//push
productNames.push("OnePlus");
//unshift
productNames.unshift("Karbon");
//splice
productNames.splice(3, 0, "Vivo", "Motorola");
console.log(productNames);
//removing.Pop,shift,splice
//pop
productNames.pop();
console.log(productNames);
// //shift operation
// productNames.shift();
// console.log(productNames);
// //splice
// productNames.splice(2, 1);
// console.log(productNames);

//sorting
productNames.sort();
console.log(productNames);
console.log(prices.sort());
//spread Operator

//ES-6
//reduce 
let sumArray = prices.reduce((total, val) => {
  return total + val;
});
console.log(sumArray);
//map
let offerPrice = prices.map((val) => {
  return val - 2000;
});
console.log(offerPrice);
