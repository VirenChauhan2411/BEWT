
const fs = require("fs");

if (fs.existsSync("config.json")) {
    console.log("file exists");
} else {
    console.log("file does not exist");
}
