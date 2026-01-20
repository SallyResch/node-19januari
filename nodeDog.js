//Importing modules http and url
const http = require("http");
const url = require("url");

//let fullAddress = url.parse(address, true);
/*
console.log("Href:" + fullAddress.href);
console.log("Host:" + fullAddress.host);
console.log("Path:" + fullAddress.pathname);
console.log("Search:" + fullAddress.search);
*/
http.createServer((req, res) => {
  const path = req.url;
  let fullPath = url.parse(path, true);
  let queries = fullPath.query;
  let urlPath = fullPath.pathname;
  console.log(`Full Path: ${fullPath}`);

  console.log(`Url:`, path);
  console.log(`Path:`, urlPath);
  console.log(`Queries:`, queries);
  res.writeHead(200, "Okie Dokie on 3031", { "Content-type": "text/html" });
  res.write("<h1>Hello DogLovers</h1>");
  res.write("<div><p>This is a node server for dogs</p></div>");

  if (path === "/homepage") {
    res.write(`<div><h1>Fluffer mlem extremely cuuuuuute snoot clouds, dat tungg tho long woofer smol wow such tempt, dat tungg tho maximum borkdrive doge. Big ol mlem wow very biscit corgo big ol, heckin good boys and girls mlem wow very biscit big ol pupper you are doing me the shock, big ol heckin angery woofer smol. Borkdrive thicc pats what a nice floof, length boy borkdrive.  vvv stop it fren many pats. Yapper doge vvv fluffer stop it fren, I am bekom fat ur givin me a spook noodle horse.</h1></div>`);
  }
  console.log("Query:", queries.dog);

  if (urlPath === "/dog") {
    res.write("<h2>This is a demo for dog-route</h2>");

    if (queries.name) {
      res.write(`<p>Dog name: ${queries.name}</p>`);
    }

    if (queries.color) {
      res.write(`<p>Dog color: ${queries.color}</p>`);
    }

    if (queries.name === "Chocolate") {
      res.write(`<h2>Dog named ${queries.name} says: Woof woof 🐕</h2>`);
    }

    if (queries.color === "brown") {
      res.write("<h2>This dog is brown 🤎</h2>");
    }
  }
  res.end();
}).listen(3031, () => console.log("Listening to port 3031"));