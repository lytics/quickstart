var express = require('express')
  , util = require('util')
  , fs = require('fs')
  , ejs = require('ejs')

// global app
app = express();

/* 
Setup the express web app config/settings:
  - views, templating, directories 
*/
//app.use(express.static(__dirname + '/'));
app.disable('x-powered-by');

// log each request
app.use(function(req, res, next){
  res.on('finish', function(){
    console.log(req.method, JSON.stringify(req.originalUrl), res.statusCode);
  });
  next();
});
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(__dirname + '/bootstrap'));
app.use(express.static(__dirname + '/css'));
app.use(express.static(__dirname + '/images'));
app.use(express.static(__dirname + '/js'));
app.use(express.static(__dirname + '/views'));
app.use(express.static(__dirname + '/'));// also allow serving /views/page.html statically
//app.set('views', __dirname + '/views');
//app.set('view engine', 'html');
//app.enable("jsonp callback");
// set default layout, combined with above register "html" causes layout.html to be view
//app.locals.layout = 'layout';
/*
app.get('/', function(req, res){
  res.render('index',{layout:false});
});
*/
app.listen(8044);