// Apply methods in JS
const studentInfo = {
  studentDetails: function (qualification, branch) {
    return (
      this.rollNumber +
      " " +
      this.studentName +
      " " +
      qualification +
      " " +
      branch
    );
  },
};
const student = {
  rollNumber: 593,
  studentName: "SivaReddy",
};
console.log(studentInfo.studentDetails.apply(student, ["BTECH", "CSE"]));
