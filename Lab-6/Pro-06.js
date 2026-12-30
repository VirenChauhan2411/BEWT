const fs = require("fs");

const data = fs.unlink("data.txt",(err)=>{
    if(err)
    {
        console.log(err)
    }
    else{
        console.log("File created Successfully")
    }
})