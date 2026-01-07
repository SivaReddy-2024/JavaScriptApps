// call back hell problem in JS
const studentInfo = () => {
  console.log("Student details are :");
  //first inner function
  setTimeout(() => {
    let rollNumbers = [1, 2, 3, 4];
    console.log(rollNumbers);
    //second inner function
    setTimeout(
      (roll_numbers) => {
        const data = {
          sName: "SivaReddy",
          sQualification: "BTECH",
        };
        console.log(`sName is ${data.sName} 
    qualification is ${data.sQualification} and
     rollNUmber is ${roll_numbers}`);
      },
      2000,
      rollNumbers[1]
    );
  }, 2000);
};
studentInfo();
