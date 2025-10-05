const express = require('express');
const app = express();
//const routes = express.Route();
const port = 3000;
app.set('view engine', 'ejs');
app.use(express.static('./public'))

app.get('/', (req, res) => {
  res.send("Hello ji")
})

app.get('/ren', (req, res) => {
  res.render('try')
})

app.get('/error', (req, res, next) => {
  throw Errror("Error aagyi hai.")
})

app.use(function errorHandler(err, req, res, next){
  if(res.headerSent){
    return next(err);
  }
  res.status(500);
  res.send('error');
})

app.listen(port);

