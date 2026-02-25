//  Q-8: Find the largest number in an array
let numbers = [10, 45, 78, 23, 89, 12];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest:", largest);