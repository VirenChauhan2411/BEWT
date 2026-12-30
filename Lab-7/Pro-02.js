const http = require("http")
const port = 3000
const server = http.createServer((req,res)=>{
    if(req.url == "/")
    {
        res.end("Home Page")
    }
    else if(req.url == "/about")
    {
        res.end("About Page")
    }
        else if(req.url == "/Contect")
    {
        res.end("Contect Page")
    }
        else if(req.url == "/Info")
    {
        res.end("Info Page")
    }
        else if(req.url == "/Detail")
    {
        res.end("Detail Page")
    }
    res.end("Hello WOlrd")
})
server.listen(port ,()=>{
    console.log("Server is Started : "+port)
})