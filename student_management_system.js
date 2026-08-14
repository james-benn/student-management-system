const students = [
  {
    id: 1,
    name: "John",
    age: 20,
    department: "Computer Science",
    scores: [70, 85, 90]
  },
  {
    id: 2,
    name: "Mary",
    age: 19,
    department: "Mathematics",
    scores: [40, 45, 50]
  },
  {
    id: 3,
    name: "David",
    age: 21,
    department: "Physics",
    scores: [88, 92, 95]
  },
  {
    id: 4,
    name: "Sarah",
    age: 22,
    department: "Chemistry",
    scores: [60, 75, 80]
  },
  {
    id: 5,
    name: "Grace",
    age: 20,
    department: "Biology",
    scores: [55, 65, 70]
  }
];


// Task 1: Display All Students
console.log("=== ALL STUDENTS ===");

for (const student of students) {
  console.log(
    `ID: ${student.id}, Name: ${student.name}, Department: ${student.department}`
  );
}


// Task 2: Calculate Average Score
console.log("\n=== AVERAGE SCORES ===");

for (const student of students) {
  let total = 0;

  for (const score of student.scores) {
    total += score;
  }

  const average = total / student.scores.length;

  console.log(
    `${student.name} - Average Score: ${average.toFixed(2)}`
  );
}


// Task 3: Determine Pass or Fail
console.log("\n=== PASS OR FAIL ===");

for (const student of students) {
  let total = 0;

  for (const score of student.scores) {
    total += score;
  }

  const average = total / student.scores.length;

  if (average >= 50) {
    console.log(`${student.name} - PASS`);
  } else {
    console.log(`${student.name} - FAIL`);
  }
}


// Task 4: Find the Best Student
let bestStudent = null;
let highestAverage = 0;

for (const student of students) {
  let total = 0;

  for (const score of student.scores) {
    total += score;
  }

  const average = total / student.scores.length;

  if (average > highestAverage) {
    highestAverage = average;
    bestStudent = student;
  }
}

console.log("\n=== BEST STUDENT ===");
console.log(
  `${bestStudent.name} - Average Score: ${highestAverage.toFixed(2)}`
);