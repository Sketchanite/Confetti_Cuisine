/*
  Description: Reads the page and asset files for the web server.
  Author: James Roberts
  Date: 12/02/2026
*/

const fs = require("fs"),

httpStatus = require("http-status-codes"),

contentTypes = require("./contentTypes");



// Reads the requested file and stops after sending an error if it can't be opened.
module.exports = {

getFile: (file, res) => {

fs.readFile(`./${file}`, (error, data) => {

if (error) {

res.writeHead(httpStatus.INTERNAL_SERVER_ERROR,

contentTypes.html);

return res.end("There was an error serving content!");

}

res.end(data);

});

}

};

