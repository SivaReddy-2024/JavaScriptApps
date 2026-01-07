//More features of ES-6
//multi line strings.
let desc = `Top college in Ap.
More attractive.
More requirements`;
console.log(desc);
//string interpolation
let firstName = "SivaReddy";
let lastName = "Kavuri";
console.log(`${firstName} ${lastName}`);
//Array destructing
let pNames = ["Lg", "Realme", "Vivo"];
let [brand1, brand2, brand3] = pNames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
let movieDetails = {
  movieName: "bahubali",
  directorName: "Rajamouli",
  production: "SivaReddy",
};
let { movieName, directorName, production } = movieDetails;
console.log(movieName);
console.log(directorName);
console.log(production);
