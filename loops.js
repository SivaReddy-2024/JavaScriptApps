// //Looping statements in JS
// //for loop
// for (let i = 1; i <= 10; i++) {
//   console.log("for loop" + i);
// }
// //while loop
// let j = 1;
// while (j <= 10) {
//   console.log("while loop" + j);
//   j++;
// }
// //doWhile loop
// let k = 1;
// do {
//   console.log("doWhile loop" + k);
//   k++;
// } while (k <= 10);
// //ES-6 loops
// //for in and for off loops
// //These loops are used for getting inforamtion from iterable(arrays,strings,objects).
// let productName = ["Realme", "Apple", "samsung", "poco"];
// for (let names of productName) {
//   console.log(names);
// }
// //for in loop
// let employeeInfo = {
//   empid: 1,
//   empName: "SivaReddy",
//   empSalary: 25000,
// };
// for (let info in employeeInfo) {
//   console.log(employeeInfo[info]);
// }
let collegeName = "vignan";
for (let char of collegeName) {
  console.log(char);
}
