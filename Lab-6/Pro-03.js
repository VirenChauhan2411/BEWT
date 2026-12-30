const fs = require("fs");
console.log("1");
const data = fs.readFileSync('data.txt').toString();
console.log(data);    
console.log("2");
