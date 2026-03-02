// 
const http = require("http")

const handleAllRequests = (requestObject, responseObject) => {
    console.log("Hi, my server just recieved a request")
    // console.log(requestObject);

    const url = requestObject.url;
    if(url === "/"){
        responseObject.write("<h1>Welcome to the Home page</h1>")
    }else if(url === "/login"){
        responseObject.write("<h1>welcome to login page</h1>")
    }else {
        responseObject.write("<h1>PAGE NOT FOUND</h1>")
    }

  
    responseObject.write("<h1>'This is a test here'</h1>")
    responseObject.end('<h1>"This is a NODE class"</h1>')

}

const server = http.createServer(handleAllRequests);

server.listen(3000, "127.0.0.1", () => {
    console.log("My server is listening to request on port 3000")

    
})
