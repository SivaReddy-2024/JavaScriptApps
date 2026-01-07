//Stack Demo IN Js
function one() {
  two();
  console.log("first function");
}
function two() {
  three();
  console.log("second function");
}
function three() {
  console.log("third function");
}
one();
