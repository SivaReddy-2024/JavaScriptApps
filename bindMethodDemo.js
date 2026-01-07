// bind methods in JS
const movieInfo = {
  heroName: "NTR",
  heroineName: "KAJAL",
  movieDetails: function () {
    return this.heroName + " " + this.heroineName;
  },
};
const bahubali = {
  heroName: "PRABHAS",
  heroineName: "ANUSKHA",
};
const movieResult = movieInfo.movieDetails.bind(bahubali);
console.log(movieResult());
