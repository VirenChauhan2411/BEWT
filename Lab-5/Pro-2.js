// Write a program that uses child_process.spawn() to run the command to print
// files and folders of current directory.

const child_process = require("child_process");

const child = child_process.spawn('cmd',['/c','dir']);

child.stdout.on('data',(data)=>{
    console.log("STDERR : ",data.toString());
})

child.stderr.on('data',(data)=>{
    console.log("STDERR : ",data);
})