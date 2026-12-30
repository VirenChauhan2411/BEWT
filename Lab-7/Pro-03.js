const http = require("http")
const fs = require("fs")
const port = 3000
const server = http.createServer((req, res) => {
    fs.readFile("about.txt", "utf-8", (err, data) => {
      if(err)
      {
        res.end("======File Not Foudnd=====")
      }
      else
        res.end(data)
    })
})

server.listen(port ,()=>{
    console.log("Server is Started : "+port)
})

