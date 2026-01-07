//types of call back function's in JS
//anonymous function
let prices = [20000, 30000, 40000, 50000];
const newPrice = prices.map((val) => {
  return val - 5000;
});
console.log(newPrice);
//Named function
function pushpa() {
  console.log("PUSHPA");
}
function panIndia(sukumarMovie) {
  return sukumarMovie;
}
panIndia(pushpa());
