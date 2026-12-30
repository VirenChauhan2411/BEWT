const os = require('os');

const cpus = os.cpus();

console.log(" CPU :", cpus.length);


cpus.forEach((cpu, index) => {
    console.log("Core", index + 1, ":", cpu.model);
});


console.log(os.networkInterfaces());