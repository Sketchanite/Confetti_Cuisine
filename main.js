/*
  Description: A site for booking classes for cooking.
  Author: James Roberts
  Date: 12/02/2026
*/

"use strict";



const port = 3000,

http = require("http"),

httpStatus = require("http-status-codes"),

router = require("./router"),

contentTypes = require("./contentTypes"),

utils = require("./utils");



// Connect the supplied pages and assets to their requested addresses.
router.get("/", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.html); utils.getFile("views/index.html", res);

});



router.get("/courses.html", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.html); utils.getFile("views/courses.html", res);

});



router.get("/contact.html", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.html); utils.getFile("views/contact.html", res);

});



router.post("/", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.html); utils.getFile("views/thanks.html", res);

});



router.get("/graph.png", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.png); utils.getFile("public/images/graph.png", res);

});



router.get("/people.jpg", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.jpg); utils.getFile("public/images/people.jpg", res);

});



router.get("/product.jpg", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.jpg); utils.getFile("public/images/product.jpg", res);

});



router.get("/confetti_cuisine.css", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.css);

utils.getFile("public/css/confetti_cuisine.css", res);

});



router.get("/bootstrap.css", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.css);

utils.getFile("public/css/bootstrap.css", res);

});



router.get("/confetti_cuisine.js", (req, res) => {

res.writeHead(httpStatus.OK, contentTypes.js);

utils.getFile("public/js/confetti_cuisine.js", res);

});



// Serve the questions page and its form styles and validation script.
router.get("/questions.html", (req, res) => {
res.writeHead(httpStatus.OK, contentTypes.html); utils.getFile("views/questions.html", res);
});

router.get("/questions.css", (req, res) => {
res.writeHead(httpStatus.OK, contentTypes.css); utils.getFile("public/css/questions.css", res);
});

router.get("/questions.js", (req, res) => {
res.writeHead(httpStatus.OK, contentTypes.js); utils.getFile("public/js/questions.js", res);
});

// Start the application on the port specified in the assignment.
http.createServer(router.handle).listen(port);

console.log(`The server is listening on port number: ${port}`);

