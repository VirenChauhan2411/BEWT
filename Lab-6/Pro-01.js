// Write a program using fs.watch() to monitor changes in watchme.txt. Whenever
// file content changes, print: “File Changed”

// const fs = require("fs");

// if (fs.watch("config.json")) {
//     console.log("File  chaged");
// } else {
//     console.log("File not changed");
// }

const fs = require("fs");

fs.watch("config.json", (old, filename) => {
    if (old === "change") {
        console.log("File Changed");
    }
} )