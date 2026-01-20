/*
http module - Enables the http protocol between server and client
url module - breaks the url into parts
fs module - file systems, enables reading and writing to external files
*/
console.log("Hello World");
//HTTP-module create an http-module as an object, gives access to all its methods.
const http = require("http");
const url = require("url");

const address = "http://www.sallyzoo.com/dog?name=bichonhavanais&fur=brown";
let fullAddress = url.parse(address, true);
/*
console.log("Href:" + fullAddress.href);
console.log("Host:" + fullAddress.host);
console.log("Path:" + fullAddress.pathname);
console.log("Search:" + fullAddress.search);
*/
http.createServer((req, res) => {
  res.writeHead(200, "All is Okie Dokie", { "Content-type": "text/html" })
  const path = req.url;
  let fullPath = url.parse(path, true);
  let queries = fullPath.query;
  let urlPath = fullPath.pathname;
  console.log("Queries:", queries);
  console.log(query.name);
  if ((req.url === "/about") && (query.name === "bichonhavanais")) {
    res.write("<h1>This is the Aboutpage</h1>");
    res.write("<a href='/'>Go back</a>")
  } else {
    res.write("<h1>Hello World</h1>");
    res.write("<a href='/about'>About page</a>")
    res.end();
  }

}).listen(3030, () => console.log("Webserver connected to port 3030"));

