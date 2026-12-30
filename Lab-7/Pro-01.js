const http = require("http")
const port = 3000
const server = http.createServer((req,res)=>{
    if(req.url == "/")
    {
        res.end("Home Page")
    }
    res.end("Hello WOlrd")
})
server.listen(port ,()=>{
    console.log("Server is Started : "+port)
})