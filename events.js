//Events in JS
function buttonResult() {
  alert("HI");
}
let btnValue = document.getElementById("demo");
btnValue.addEventListener("click", buttonResult);
//Click logic with arrow function
let result = () => {
  alert("Hello");
};
let butValue = document.getElementById("demo1");
butValue.addEventListener("click", result);
//mouse hover
let hover = document.getElementById("collegeName");
const mouseHover = () => {
  hover.style.color = "blue";
};
const mouseOutLogic = () => {
  hover.style.color = "";
};
hover.addEventListener("mouseover", mouseHover);
hover.addEventListener("mouseout", mouseOutLogic);
