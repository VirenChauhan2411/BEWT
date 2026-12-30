const arr = [32, 68, 84, 45, 91];

const pass = arr.filter((n) => n >= 40);
console.log("Passing markss:", pass);

const highest = arr.find((n) => n >= 75);
console.log("First marks of 75 or higher:", highest);
