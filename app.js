let student = [
  ["aman", 98],
  ["arun", 67],
  ["ajay", 33],
];
for (let i = 0; i < student.length; i++) {
  console.log(`info about student number ${i}`);

  for (let j = 0; j < student[i].length; j++) {
    console.log(student[i][j]);
  }
}
