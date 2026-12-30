const fs = require("fs");

const Data = fs.readdir("data","UTF-8",(err, data)=>{
    console.log(data)
})
console.log(Data)