//to update DOM
document.getElementById("info").innerHTML = "best college";
document.getElementById("self").style.color = "blue";

const text = document.createElement("h2");
text.innerText = "welcome to CSE";
document.body.appendChild(text);
document.getElementById("info").setAttribute("class", "demoClass");
