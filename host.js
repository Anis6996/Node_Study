const http = require("http");
const fs = require("fs");
port = 4000;

const handleReadefile =(filename ,statuscode, req ,res )=>{
       fs.readFile(filename , "utf-8" , (err ,data)=>{
            if(err){
                console.log(err);
            } else {
                res.writeHead(4000 , {
                    "Content-type": "text/html"
                });
                res.write(data);
                res.end();
            }
        })
}

const server = http.createServer((req ,res)=>{

    if(req.url === "/"){
      handleReadefile("index.html" , 200, req ,res)
    }    else if(req.url === "/about"){
      handleReadefile("about.html", 200  , req ,res)
    }   else{
        console.log("wrong")
    }
    // if end----
    
});

server.listen(port , ()=>{
    console.log("your server is running ")
})