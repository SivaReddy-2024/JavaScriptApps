// THIS keyword in JS
const employeeInfo = {
  firstName: "SIVAREDDY",
  lastName: "KAVURI",
  employeeDetails: function () {
    return this.firstName + " " + this.lastName;
  },
};
console.log(employeeInfo.employeeDetails());
 
