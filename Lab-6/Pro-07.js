const fs = require("fs");

const data = fs.mkdir("data",(err)=>{
    if(err)
    {
        if(err.code === "EEXIST")
        {
            console.log("Folder is alredy existed")
            return;
        }
        else{

            console.log("Error:",err.message)
        }
    }
    else{
        console.log("File created Successfully")
    }
})