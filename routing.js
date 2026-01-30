const http = require("http");
const fs = require("fs");

const port =3000;
const hostname ="127.0.0.1";

const myserver = http.createServer((req ,res)=>{

  const handlereadFile = (statuscode , filelocation)=>{
       fs.readFile(filelocation , (err, data)=>{
            res.writeHead( statuscode,{ "Content-Type " : "text/html"});
            res.write(data)
            res.end();

        });
  }

    
    if (req.url === "/") {
        handlereadFile(200, "./index.html" );
    }
        
    else if (req.url === "/aboit"){
       handlereadFile(200, "./abiut.html" );
    }
        
    else if (req.url === "/submit"){
        handlereadFile(200, "./submit.html" );
    }
        
    else {
        handlereadFile(200, "./error.html" );
        
    }
}); 

myserver.listen(port ,hostname,()=>{
    console.log(` http://${port}:${hostname}`);
});





