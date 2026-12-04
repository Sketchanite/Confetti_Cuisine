/*
  Description: Connects the requested addresses to the application routes.
  Author: James Roberts
  Date: 12/02/2026
*/

const httpStatus = require("http-status-codes"),

contentTypes = require("./contentTypes"),

utils = require("./utils");



// Keep GET and POST callbacks in separate route lists.
const routes = {

"GET": {},

"POST": {}

};



// Call the matching route or show the supplied error page.
exports.handle = (req, res) => {

try {

routes[req.method][req.url](req, res);

} catch (e) {

res.writeHead(httpStatus.OK, contentTypes.html);

utils.getFile("views/error.html", res);

}

};

// Register the callback to use for each requested address.
exports.get = (url, action) => {

routes["GET"][url] = action;

};

exports.post = (url, action) => {

routes["POST"][url] = action;

};

