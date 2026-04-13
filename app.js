// import files and packages up here
var express = require('express')
var app = express()
var morgan = require('morgan')
var database = require('./data.json')
app.use(morgan('dev'))
app.get('/data', function(req, res) {
    res.send(database);
})
app.get('/', function(req, res) {
      res.send("<h1>html string</h1>");
});
// add your routes and middleware below

// finally export the express application
module.exports = app;
