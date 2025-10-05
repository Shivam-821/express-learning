const express = require("express");
const route = express.Router();
const UserModel = require("./users");

//creation of model
route.get("/create", async function (req, res) {
  const createdUser = await UserModel.create({
    username: "shivam881",
    age: 20,
    name: "Shivam",
    email: "shivam32@hahaha.com",
  });
  res.send(createdUser);
});

// reading all document of a model
route.get("/read", async function (req, res) {
  let allUser = await UserModel.find();
  res.send(allUser);
});

// reading one document of a model
route.get("/readOne", async function (req, res) {
  let oneUser = await UserModel.findOne({ username: "shivam881" });
  res.send(oneUser);
});

// deleting a document from model
route.get("/delete", async function(req, res){
  let deletedUser = await UserModel.findOneAndDelete({username: "shivam881"})
  res.status(200).json(deletedUser)
})

//creating a session
route.get('/sessCreate', function(req, res){
  req.session.value = 10;
  req.session.ban = true;
  res.render('index')
})

//To check a session
route.get('/sessCheck', function(req, res){
  if(req.session.ban === true){
    res.status(200).send("You are banned &#10060");
  }
})

//To delete session
route.get('/sessDelete', function(req, res){
  req.session.destroy(function(err){
    if(err) throw err;
    res.send("Ban removed &#128513");
  })
})

route.get("/", (req, res) => {
  res.send("Arre baba express-generator ka use ho raha hai.");
  // res.render('index')
});

module.exports = route;
