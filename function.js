// //Functions in  JS
// function showMessage() {
//   console.log("Inside a function");
// }
// showMessage();
// //Funtion with parameters
// function sumNumbers(a, b) {
//   console.log("Sum : " + (a + b));
// }
// sumNumbers(10, 20);
// //function with return value
// function mulNum(c, d) {
//   return c * d;
// }
// let result = mulNum(2, 3);
// console.log(result);
// // ES-6 function syntax's
// //Arrow function
// const arrowDemo = () => {
//   console.log("Inside arrow function");
// };
// arrowDemo();
// //arrow with parameters
// const arrowParam = (a, b) => {
//   console.log("sum of numbers " + (a + b));
// };
// arrowParam(10, 20);
// //in a simple way
// const arrowSum = (a, b) => a + b;
// console.log(arrowSum(10, 20));
// //arrow function with return a value
// const productNums = (c, d) => c * d;
// let solution = productNums(10, 20);
// console.log(solution);

//Rest Parameter
let functionExample = (a, c, ...b) => {
  console.log("The value of a :" + a);
  console.log("The value of b :" + b);
  console.log("The value of c :" + c);
};
functionExample(10, 20, 30, 40, 50);

//default parameters.
let addNumbers = (e = 60, f) => {
  console.log(e + f);
};
addNumbers(60);
