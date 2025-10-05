/* users [icon: user] {
  id string pk        // mongoose porvides _id bydefault to every document.
  username string
  email string
  fullName string
  avatar string
  coverImage string
  watchHistory ObjectId[] videos
  password string
  refreshToken string
  createdAt Date
  updatedAt Date
} */

// step 5
import mongoose, { Schema } from "mongoose";
// step 6
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullname: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    avatar: {
      type: String,
    },
    coverImage: {
      type: String, //cloudnary URL
    },
    watchHistory: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],
    password: {
      type: String,
      required: [true, "password is required"],
      // second parameter is for user if first condition is not satisfied.
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true } // for createdAt and updatedAt
);

// ------------------------------------------------------------------------

// step 6
// we want to encrypt user password before saving it to db, for this will use a library: bcrypt
// npm i bcrypt

// password should be stored in encrypted format in db. so just before saving the details to password we will encrypt the password.

userSchema.pre("save", async function (next) { // here we used pre hook
  // this have access to all of our data in userSchema.
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10); // giving info to hash of our password not any other data.

  next();
});

// now nobody knows the password and there is a method to decrypt the password.

// there is a function in bcrypt : compare(),  this process takes a time to compare. so write await
// it will take the user password and password from the db which is in encrypted form and decrypt it and then compare them.
userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password);
};

/*  use case of it: 
  const isMatch = await user.isPasswordCorrect("userEnteredPassword");
  if (isMatch) {
    console.log("Password is correct!");
  } else {
    console.log("Invalid password.");
  }
*/

//-------------------------------------------------------------------------

// step 7
// Whenever user is logged in we are going to generate a token // refresh token- long term token. JWT token

//access token and refersh token are JWT token. access token is valid for short term and is given to user when they login.
// npm i jsonwebtoken  // JWT- Json web Token.

userSchema.methods.generateAccessToken = function(){
  // short lived access token: expiry time depends on us.
  return jwt.sign({
    _id: this._id,
    email: this.email,
    username: this.username
  },
  process.env.ACCESS_TOKEN_SECRET,
  {expiresIn: process.env.ACCESS_TOKEN_EXPIRY}
)
}

userSchema.methods.generateRefereshToken = function(){
  // short lived access token: expiry time depends on us.
  return jwt.sign({
    _id: this._id
  },
  process.env.REFERESH_TOKEN_SECRET,
  {expiresIn: process.env.REFERESH_TOKEN_EXPIRY}
)
}


export const User = mongoose.model("User", userSchema);

// mongodb converts User into lowercase always: user, but it's a good practice to write first alphabet capital.
