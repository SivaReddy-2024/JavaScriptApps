//Objects in JS
const movieInfo = {
  movieName: "akanda",
  heroName: "NBK",
  directorName: "boyapatiSrinu",
};
//How to get specific property with dot property
console.log(movieInfo.directorName);
//another Way of accessing using accessor
console.log(movieInfo["heroName"]);
// for (let info in movieInfo) {
//   console.log(info);
// }

//es-6 advanced js
//object.keys with that we can get propertys
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});
//to get only values
Object.values(movieInfo).forEach((val) => {
  console.log(val);
});
//to get keys and values
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry);
});
//for off
for (let [info, infoValue] of Object.entries(movieInfo)) {
  console.log(info + " :" + infoValue);
}
//Nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//Cart Object
const placedOrder = {
  products: [
    {
      pid: 101,
      pname: "Drone",
      price: 10000,
    },
    { pid: 102, pname: "AC", price: 20000 },
  ],
  shippingAddress: {
    area: "vadlamudi",
    street: "vignan",
    pincode: 523187,
    state: "AP",
  },
  userInfo: {
    uid: 1001,
    uname: "SivaReddy",
  },
};
console.log(placedOrder.userInfo.uname);
