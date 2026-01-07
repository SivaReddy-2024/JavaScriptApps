// with closers in JS
const closerResult = (() => {
  let counter = 0; // created ONCE
  return function () {
    // closure
    counter += 1;
    return counter;
  };
})();

console.log(closerResult());
console.log(closerResult());
console.log(closerResult());
