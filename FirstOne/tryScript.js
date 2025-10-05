const express = require('express');
const app = express();
const port = 3000;

//middleware written before route code and also executes before route code.
app.use((req, res, next) =>{
    console.log("First middleware hoon.");
    next();
})

app.get('/', (req, res) => {
    res.send("Hello");
})

app.post('/hello', (req, res) => {
    res.send("kya hal chal")
})
/* 
    dynamic routing: if a route have some common part and few parts are changing then we use dyanmic routing.
    /profile/harsh
    /profile/raj
    /profile/vihan
    /profile/rahul

    // Here /profile route is same for all but it is changing for /name only.
    ////////////  /profile/:username //////  (we use ':name' to define dynamic routing.)
*/
app.get('/profile/:username', (req, res) => {
    res.send(`${req.params.username} ka profile open hai.`)
})

// template engine: ejs template engine- looks like html but not a html its a ejs file.
//makes html to behave dynamically.
app.set("view engine", "ejs");

app.get('/one', function(req, res){
    res.render('index', {age: 20})
})

/* 
    static files - images, stylesheets, frontend JsS setup karna.
*/
app.use(express.static('./public'));

// error handling
app.get('/error', (req, res, next) =>{
    throw Error("Something Went wrong")
})
app.use(function errorHandler(err, req, res, next){
    if(res.headerSent){
        return next(err)
    }
    res.status(500);
    res.render('error', {error: err})
})

app.listen(port, () => {
    console.log(`server is listening at ${port}`)

})