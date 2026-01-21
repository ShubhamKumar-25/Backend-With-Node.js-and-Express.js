
const http = require('http');
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    return res.send("Hello from my server.");
})
app.get('/about', (req, res) => {
    return res.send("<h2>This is About Page</h2>");
})
app.get('/home', (req, res) => {
    return res.send(`<h2>This is Home Page Hey: ${req.query.myname}</h2>`);
});
app.get('/name', (req, res) => {
    return res.send(`<h1>Hey everyone My name is: ${req.query.myname} and I am ${req.query.age} years old</h1>`);
})

const myserver = http.createServer(app);

// const fs = require('fs');
// const url = require('url');
// const myserver = http.createServer((req, res) => {
//     //console.log("New Request Recived");
//     if(req.url == '/favicon.ico') return res.end();
//    const log = `${Date.now()}: ${req.url} : ${req.method} server recived!\n`;
//    const myUrl = url.parse(req.url, true);
//    fs.appendFile('test.txt', log , (err, data) => {
//     //res.end("Hellow from my Server. How are you?");
//     switch(myUrl.pathname){
//         case '/':
//             res.end("Hellow from my server. how are you all?");
//             break;
//             case '/about':
//             res.end("<h1> This is About Page </h1>");
//             break;
//             case '/home':
//             const uesername = myUrl.query.myname;
//             res.end(`Hey ${uesername}, Welcome to My Home Page`);
//             break;
//             case '/product':
//             res.end("This is Product page");
//             break;
//             case '/signup':
//             if(req.method == 'GET') return res.end("This is Signup Page");
//             else if(req.method == 'POST') return res.end("From Signup form data is submitted successfully");
//             break;
//             default:
//             //res.end("404 Page is not found");
//             res.statusCode = 404;
//             break;

//     }
//    });
    
// });




const PORT = 7000;
myserver.listen(PORT, () => {
    console.log(`Server is running on localhost: ${PORT}`);
    
})
