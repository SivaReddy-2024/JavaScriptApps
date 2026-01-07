// withOut closer in
// globalscope or global variable
let counter = 1;
const counterResult = () => {
  //localScope or Local Variable
  let counter = 0;
  counter += 1;
  return counter;
};
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
