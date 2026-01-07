//multiple promises
const bookticket = () => {
  return new Promise((resolve, reject) => {
    resolve("Ticket booked");
  });
};

const getPopcorn = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "popcorn obtained");
  });
};

const getCoke = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + "ready With chilled coke");
  });
};
//to execute
bookticket()
  .then((result) => {
    return getPopcorn(result);
  })
  .then((result) => {
    return getCoke(result);
  })
  .then((result) => {
    console.log("wanna to go movie" + result);
  })
  .catch((error) => {
    console.log("error");
  });
