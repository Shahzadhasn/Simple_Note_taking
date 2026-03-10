const express = require('express');
const app = express();
const ejs = require('ejs');
const fs = require('fs');
app.set('view engine', 'ejs');
const path = require('path');
const { log } = require('console');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/user', (req, res) => {
    res.send('Hello, World!');
});
app.get('/', (req, res) => {
    fs.readdir(`./files`, (err, files) => {
         res.render('index',{files:files});
    });
   
});
app.post('/create', (req, res) => {
fs.writeFile(`./files/${req.body.title.split(' ').join('_')}.txt`, req.body.details, (err) => {
res.redirect('/');
});
});
app.get('/file/:filename',(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,'utf-8',(err,data)=>{
    res.render("task.ejs",{filename: req.params.filename, data});
    });
})
app.get('/edit/:filename',(req,res)=>{
 res.render('edit',{filename: req.params.filename});
})

app.post('/edit',(req,res)=>{
fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new }`,(err)=>{
    res.redirect('/');
})
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});