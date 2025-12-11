const employees = [
  {
    name: "James",
    age: 40,
    hobbies: ["Football", "Social media"],
  },
  {
    name: "Alex",
    age: 25,
    hobbies: ["Cryptocurrency", "Social media"],
  },
];
// Start coding here
const alexEmployee = employees.find((employee) => employee.name === "Alex");
const jamesEmployee = employees.find((employee) => employee.name === "James");

let alex = alexEmployee.name;
let alexHobbies = alexEmployee.hobbies;
let alexAndJamesAge = alexEmployee.age + jamesEmployee.age;

console.log(alex);
console.log(alexHobbies);
console.log(alexAndJamesAge);
