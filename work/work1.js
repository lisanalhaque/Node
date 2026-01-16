const fs = require("fs");

function create() {
  fs.mkdir("wrokFolder", (err) => {
    if (err) throw err;
    console.log("Created");
  });
}

function write() {
  fs.writeFile("wrokFolder/work1.js", "workkkkkk", (err) => {
    if (err) throw err;
    console.log("Data added");
  });
}


function read() {
  fs.readFile("wrokFolder/work1.js", "utf8", (err, data) => {
    if (err) throw err;
    console.log("Read data", data);
  });
}

module.exports = { create, write, read };