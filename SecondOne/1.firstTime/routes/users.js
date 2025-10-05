//We setup data base here.
const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/trydb");

const userSchema = mongoose.Schema({
  username: String,
  name: String,
  age: Number,
  email: String,
});

module.exports = mongoose.model("user", userSchema);

/* 
  const mongoose = require('mongoose')
  mongoose.connect('mongodb://127.0.0.1:27017/data_baseName)

  const userSchema = mongoose.Schema({
    username: String,
    name: String,
    age: Number,
  })

  module.export = mongoose.model('user', userSchema)

  // IN index.js file: 
  const userModel = require('./user')

  route.get('/create', async function(req, res){
  try{
    const createdUser = await userModel.create({
      username: "shivam881",
      age: 20,
      name: "Shivam"
    })
    res.status(200).json(createdUser);
  }catch(err){
    console.log(err)
    res.status(500).send("Unable to process");
  }
  })

  route.get('/read', async function(req, res){
    const allUser = await userModel.find();
    res.status(200).json(allUser);
  })
  
  route.get('/readOne', async function(req, res){
    const oneUser = await userModel.findOne({username: "shivam881"});
    res.status(200).json(oneUser);
  })

  route.get('/delete', async function(req, res){
    const deletedUser = await userModel.findOneAndDelete({username: "shivam881"})
    if(!deletedUser){
      return res.status(404).send("User Not Found")
    }
    res.status(200).json(deletedUser)
  })


  module.export = route

*/
