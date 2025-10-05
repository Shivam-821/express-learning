var express = require('express');
var router = express.Router();

const userModel = require('./users');

router.get('/create', async function(req, res){
  const userdata = await userModel.create({
    username: "Mani",
    nickname: 'TeraMani',
    description: "Tera Mani sab sambhal lega",
    categories: ['superrich', 'carless', 'powerful'],
  });
  res.status(200).json(userdata)
})

//Normal find() to get users
router.get('/normalfind', async function(req, res){
  const originalData = await userModel.find();
  res.status(200).json(originalData)
})
// How can I perform a case-insesitive search in Mongoose?
router.get('/find', async (req, res) =>{
  let regex = new RegExp('^MAN$', 'i')// makes Man insensitive(case Sensitivity disabled)
  //if we not use'^username$' and use 'username' then we will get all the username which have sameUsername it. ex-Man, Woman.
  let usersDetail = await userModel.find({username: regex})
  res.status(200).json(usersDetail) 
})

//How do I find documents where an array field contains all of a set of value?
// we have to find such users which have some same categories

router.get('/findNew', async (req, res)=>{
let userInfo = await userModel.find({categories: {$all: ['fearless']}});
  res.status(200).json(userInfo);
})

//How can I serach for documents with a specific date range in Mongoose?
router.get('/findDate', async (req, res)=>{
  let date1 = new Date('2025-01-22');
  let date2 = new Date('2025-01-24')
  let details =  await userModel.find({dateCreated: {$gte: date1, $lte: date2 }});
  res.json(details)
})

//How can I filter documents based on the existance of a field in Mongoose
router.get('/findExist', async (req, res) =>{
  let userr = await userModel.find({categories: {$exists: true}})
  res.status(200).json(userr)
})

// Howcan I filter documents based on a specific field's length in Mongoose
router.get('/findlength', async (req, res) => {
  let userl = await userModel.find({
    $expr: {
      $and: [
        { $gte: [{ $strLenCP: "$nickname" }, 0] },
        { $lte: [{ $strLenCP: "$nickname" }, 7] },
      ],
    },
  });
  res.status(200).json(userl)
})


router.get('/delete', async (req, res) =>{
  const deletedUser = await userModel.findOneAndDelete({
    username: "ManPerson",
  });
  res.status(200).json(deletedUser)
})

router.get('/', function(req, res){
  res.render('index')
})

module.exports = router;
