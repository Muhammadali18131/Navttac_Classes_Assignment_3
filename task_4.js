// Lab Task 4

// Objective:
// 1. Count how many users are enrolled in each course using only for loops.2. Display each course
// with the number of students enrolled.3. Print the most popular course with the highest number
// of students.

const users = [
{ name: "Alice", courses: ["Math", "Science", "English"] },
{ name: "Bob", courses: ["Math", "Art"] },
{ name: "Charlie", courses: ["Science", "Math", "History"] },
{ name: "David", courses: ["Math", "English"] },
{ name: "Eve", courses: ["Art", "Science"] }
];

// Step 1: Count how many users are enrolled in each course using only for loops.
let courseCounts = {};

for (let i = 0; i < users.length; i++) {
  for (let j = 0; j < users[i].courses.length; j++) {
    const course = users[i].courses[j];
    courseCounts[course] = (courseCounts[course] || 0) + 1;
  }
}

console.log("Course Counts:", courseCounts);

// Step 2: Display each course with the number of students enrolled.
for (const course in courseCounts) {
  console.log(`${course}: ${courseCounts[course]} students`);
}
console.log("");

// Step 3: Print the most popular course with the highest number of students.
let mostPopularCourse = "";
let maxCount = 0;

for (const course in courseCounts) {
  if (courseCounts[course] > maxCount) {
    maxCount = courseCounts[course];
    mostPopularCourse = course;
  }
}

console.log(`Most popular course: ${mostPopularCourse} with ${maxCount} students`);