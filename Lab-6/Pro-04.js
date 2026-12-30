const fs = require("fs");

const data = fs.writeFile("data.txt","My Name is Viren",(err)=>{
    if(err)
    {
        console.log(err)
    }
    else{
        console.log("File created Successfully")
    }
})