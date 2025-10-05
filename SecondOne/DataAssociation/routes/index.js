var express = require("express");
var router = express.Router();
const userModel = require("./users");
const postModel = require("./posts");

router.get("/", function (req, res, next) {
  res.send("index");
});

// router.get("/alluserposts", async (req, res) => {
//   const user = await userModel
//                 .findOne({_id: ""})
//                 .pollute(posts);
//   res.send(user);
// })

router.get("/createuser", async (req, res) => {
  console.log("flow comes here")
  const createdUser = await userModel.create({
    username: "Shivam",
    password: "1234",
    posts: [],
    email: "shivam12@myname.com",
  });
  res.send(createdUser);
});

// router.get("/createpost", async (req, res) => {
//   const createdPost = await postModel.create({
//     postText: "Hello goodmorning everyone",
//     user: "",
//   });
//   let user = await userModel.findOne({ _id: "" });
//   user.posts.push(createdPost._id);
//   await user.save();
//   res.send("Done");
// });

module.exports = router;
