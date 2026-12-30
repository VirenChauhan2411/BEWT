const fs = require("fs");

const data = fs.appendFile("data.txt","Hello how are you.??",(err)=>{
    if(err)
    {
        console.log(err)
    }
    else{
        console.log("File created Successfully")
    }
})