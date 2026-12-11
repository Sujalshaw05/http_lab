const http= require('http');
 
const server = http.createServer((req,res)=>{
    console.log('a new request arrived ');
    res.end("Hello from the server")
});
server.listen(3000,()=>{
    console.log("server is listing on port 3000");
})