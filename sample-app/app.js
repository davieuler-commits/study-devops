const http = require('http');


const server = http.createServer((req, res) => {

    res.writeHead(200, { "content-type": "text/plain" })
    return res.end('Hello World!');
});

const port = process.env.PORT || 3000;

server.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
