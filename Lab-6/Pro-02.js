const fs = require("fs");
console.log("1");
fs.readFile("data.txt",(err,data)=>{
    if(err)
    {
        console.log("Error : ",err.toString());
    }
    else{
        console.log("Exicuted Successfully")
    }
})
    console.log("2");
