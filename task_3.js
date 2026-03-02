// Lab Task 3

// ==================================================== 1 Question ============================================

// 1. Switch Statement
// Write a function that takes a day number (1-7) as input and returns the name of the day. Use
// a switch statement to return the correct day name based on the input.

let dayNumber = 2;
let dayName;

const getDayName = function(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    case 7:
      return "Sunday";
    default:
      return "Invalid day number";
  }
};

console.log(getDayName(2));

// ==================================================== 1 Question ============================================

// 2. Write a function that prints numbers from 1 to 10 using a while loop.

let i = 1;

while (i <= 10) {
  console.log(i);
  i++;
}

// ==================================================== 1 Question ============================================

// 3. Write a function that prints numbers from 10 to 1 using a do while loop.

let j = 10;

const printNumbersReverse = function() {
  do {
    console.log(j);
    j--;
  } while (j >= 1);
};

printNumbersReverse();