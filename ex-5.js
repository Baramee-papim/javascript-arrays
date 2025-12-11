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
  {
    name: "Alicia",
    age: 29,
    hobbies: ["Shopping", "Reading novels"],
  },
  {
    name: "Kody",
    age: 19,
    hobbies: ["Computer games", "Wakeboard"],
  },
];

// Start coding here
const updateEmployees = employees;
const kodyIndex = updateEmployees.findIndex(
  (employee) => employee.name === "Kody"
);

if (kodyIndex !== -1) {
  updateEmployees.splice(kodyIndex, 1);
}

console.log(employees);
