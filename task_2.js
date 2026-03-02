// Lab Task 2

// ==================================================== 1 Question ============================================

// 1. Find the sum of all numbers in the array (use reduce method) [2 marks]

let numbers = [1,2,3,4,5];

let SumOfNumbers = numbers.reduce(function(sum, numbers) {
  return sum + numbers;
}, 0);

console.log(SumOfNumbers);

// ==================================================== 2 Question ============================================

// 2. Add a new number to the end of the array [1 mark]

let arrayOne = [1,2,3,4,5,6];

let newArray = arrayOne.concat(7,8,9,10,11,12);
console.log(newArray);


// ==================================================== 3 Question ============================================

// 3. Remove the first number from the array [1 mark]


let mainArray = [1,23,4,5,32,53,12,42,45,];

mainArray.shift(0);
console.log(mainArray);

// ==================================================== 4 Question ============================================

// 4. Reverse the array [1 mark]

let aArray = [12,34,53,9,30,28,19,3,4,2,29];

for(i = aArray.length - 1; i >= 0; i--) {
  console.log(aArray[i]);
};

// ==================================================== 5 Question ============================================

// 5. Check if a specific number exists in the array [1 mark]

let longArray = [1,2,3,4,5,6,7,8,9,10];

let specified= longArray.slice(3);
console.log(specified);

// ==================================================== 6 Question ============================================

// 6. Create a new array with each number multiplied by 2 using map() [1 mark]

let newBArray = [1,2,3,56,32,64,23,42,52,90];

let multipliedArray = newBArray.map(function(number){
  return number * 2;
});
console.log(multipliedArray);


// ==================================================== 7 Question ============================================


// 7. Use filter() to find all numbers greater than 3 [1 mark]
let filterArray = [1,2,3,4,5,6,7,8,9,10];

let greaterThanThree = filterArray.filter(function(number){
  return number > 3;
});

// ==================================================== 8 Question ============================================


// 8. Use find() to get the first number that is divisible by 2 [2 marks]
let divisibleByTwo = filterArray.find(function(number){
  return number % 2 === 0;
});
console.log(divisibleByTwo);
