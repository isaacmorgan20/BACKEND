const http = require("http");

const handleAllRequests = (requestObject, responseObject) => {
    console.log("Hi, I am handle all request")

    const url = requestObject.url;
    const method = requestObject.method;

    if (method === "GET") {
        if (url === "/") {
            responseObject.writeHead(200, { 'content-type': 'text/plain' });
            responseObject.end("Welcome to my server");

        } else if (url === "/About") {
            responseObject.writeHead(200, { 'content-type': 'text/plain' });
            responseObject.end("About us");

        } else if (url === "/contact") {
            responseObject.writeHead(200, { 'content-type': 'text/plain' });
            responseObject.end("Welcome to contact page");

        } else if (url === "/time") {
            responseObject.writeHead(200, { 'content-type': 'text/plain' });
            responseObject.end(new Date().toString());

        } else if (url === "/api/student") {
            const student = {
                "name": "Isaac Morgan",
                "course": "Node.js",
                "week": 1,
            };
            responseObject.writeHead(200, { 'content-type': 'application/json' });
            responseObject.end(JSON.stringify(student))

        }else {
            responseObject.writeHead(404, { 'content-type': 'text/plain' });
            responseObject.end("404 PAGE NOT FOUND")
        }  
    };
}


const server = http.createServer(handleAllRequests);

server.listen(2000, "127.0.0.1", () => {
    console.log("my server is listening to port 2000");

})