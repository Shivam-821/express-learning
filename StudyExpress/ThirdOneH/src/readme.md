javascript

Verify
Run
Copy code
// step 1
import express from "express";
import cors from "cors";

//step 8
import cookieParser from "cookie-parser";

// step 1
const app = express();

// common middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
// express middleware
app.use(express.json({ limit: "16Kb" })); // allow all kind of json data but with a limit of 16kb.
app.use(express.urlencoded({ extended: true, limit: "50kb" })); // extended supports nested forms.
app.use(express.static("public")); //serving our assets like image, css, etc.

// step 8
app.use(cookieParser())

// step 4
// import routes
import healthcheckRouter from "./routes/healthcheck.routes.js";
import userRouter from "./routes/user.routes.js"
// step 9
import { errorHandler } from "./middlewares/error.middlewares.js";

// routes

// step 4
// route on which we are serving is /api/.... once anybody hits a request then we are not going to serve the request. healthcheck is going to handle it.
app.use("/api/v1/healthcheck", healthcheckRouter);
// step 9
app.use("/api/v1/users", userRouter)

// step 9
app.use(errorHandler); 

// step 1
export { app };
 
// constants.js

javascript

Verify
Run
Copy code
// step 2
export const DB_NAME = "vidtube"
// db/index.js

javascript

Verify
Run
Copy code
// step 2
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {

    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)

    console.log(`\n MongoDB connected! DB: ${connectionInstance.connection.host}`)

  } catch (error) {
    console.log("MongoDB Connection error ", error);
    process.exit(1); // bcz i am intensionally crashing it that's why i use 1 at the place of 0
  }
};

export default connectDB
// index.js

javascript

Verify
Run
Copy code

// step 1
import dotenv from 'dotenv'
import { app } from "./app.js"
// step 2
import connectDB from './db/index.js';

// step 1
dotenv.config({
    path: "./.env"
})
const port = process.env.PORT || 3001;

// step 2
connectDB()
.then(() => {
    app.listen(port, () => {
      console.log(`Server is listening at ${port}`);
    });
}). catch((err) => console.log("Mongodb connection error", err))

// we want our server to listen after successful db connection.
// in utils folder

// ApiError.js

javascript

Verify
Run
Copy code
// step 3
// error are so common in node js so there is a built-in class Error
class ApiError extends Error {
  constructor(
    statusCode,
    message = "Something went wrong",
    errors = [],
    stack = "" // where the error are.
  ) {
    super(message); // calls the parent class constructor
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
// ApiResponse.js

javascript

Verify
Run
Copy code

// step 3
class ApiResponse {
    constructor(statusCode, data, message = "Success"){ // if you not provide any message then sucess message will be delivered
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400 //boolean
    }
}

export { ApiResponse }
// asyncHandler.js

javascript

Verify
Run
Copy code

// step 3
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}

export {asyncHandler}
// cloudinary.js

javascript

Verify
Run
Copy code
// step 8
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
// step 10
import dotenv from "dotenv";
dotenv.config();

// step 8
// configure cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    console.log("File uploaded on cloudinary. File src: " + response.url);
    //once the file is uploaded, we would like to delete it from our server

    fs.unlinkSync(localFilePath);
    return response;
  } catch (error) {
    fs.unlinkSync(localFilePath);
    return null;
  }
};

const deleteFromCloudinary = async (publicId) => {
  try {
    const result = cloudinary.uploader.destroy(publicId);
    console.log("Deleted from cloudinary. Public id", publicId);
  } catch (error) {
    console.log("Error deleting from cloudinary", error);
    return null;
  }
};

export { uploadOnCloudinary, deleteFromCloudinary };

// use case of multer and cloudinary:

/* 
    import express from 'express';
    import multer from 'multer';
    import { uploadCloudinary } from './uploadCloudinary.js';

    const app = express();
    const upload = multer({ dest: 'uploads/' });

    app.post('/upload', upload.single('file'), async (req, res) => {
        if (!req.file) return res.status(400).send("No file uploaded.");

        const result = await uploadCloudinary(req.file.path);
    
        if (result) {
            res.json({ url: result.url });
        } else {
            res.status(500).send("File upload failed.");
        }
    });

    app.listen(3000, () => console.log("Server running on port 3000"));

*/
// now routes folder

// healthcheck.js

javascript

Verify
Run
Copy code

// step 4
import { Router } from "express";

import { healthcheck } from "../controllers/healthcheck.controller.js";

const router = Router();

router.route("/").get(healthcheck);

export default router;
// user.routes.js

javascript

Verify
Run
Copy code
// step 9
import { Router } from "express";

import {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateUserAvatar,
    updateUserCoverImage,
    getUserChannelProfile,
    getWatchHistory,
} from "../controllers/user.controller.js";
import {upload} from "../middlewares/multer.middleware.js" 
import {verifyJWT} from "../middlewares/auth.middlewares.js"


const router = Router();
// want to give the data to server.
router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },{
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser);
    router.route("/login").post(loginUser)

    // secured routes
    router.route("/logout").post(verifyJWT, logoutUser)
    router.route("/changepassword").post(verifyJWT, changeCurrentPassword)
    router.route("/regreshAccessToken").post(refreshAccessToken)
    router.route("/getUser").get(getCurrentUser)
    router.route("/updateaccountdetails").patch(updateAccountDetails)
    router.route("/updateUseravtar").patch(verifyJWT, upload.single("avatar"), updateUserAvatar)
    router.route("/updatecoverImage").patch(verifyJWT, upload.single("coverImage"), updateUserCoverImage)
    router.route("/c/:username").get(verifyJWT, getUserChannelProfile)
    router.route("/history").get(verifyJWT, getWatchHistory)

export default router;
// In models folder

// user.models.js

javascript

Verify
Run
Copy code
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
// video.models.js

javascript

Verify
Run
Copy code
// step 5
import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2"

const videoSchema = new Schema(
  {
    videoFile: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    duration: {
      type: Number,
    },
    views: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

videoSchema.plugin(mongooseAggregatePaginate)

export const Video = mongoose.model("Video", videoSchema);
// subscription.models.js

javascript

Verify
Run
Copy code
// step 5
import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema({
  subscriber: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  channel: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

export const Subscription = mongoose.model("Subscription", subscriptionSchema);
// playlist.models.js

javascript

Verify
Run
Copy code
// step 5
import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema({
  video: [
    {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },
  ],
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

export const Playlist = mongoose.model("Playlist", playlistSchema);
// comment.models.js

javascript

Verify
Run
Copy code
// step 5
import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate  from "mongoose-aggregate-pagihate-v2"

const commentSchema = new Schema(
  {
    content: {
      type: String,
    },
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

commentSchema.plugin(mongooseAggregatePaginate);

export const Comment = mongoose.model("Comment", commentSchema);
// in middlewares folder

// auth.middlewares.js

javascript

Verify
Run
Copy code
import jwt from "jsonwebtoken";
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asynchandler.js";

export const verifyJWT = asyncHandler(async (req, _, next) => {
  const token =
    req.cookies.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");
  if (!token) {
    throw new ApiError(401, "Unauthorized");
  }
  try {
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, "Unauthorized");
    }
    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid access token");
  }
});
// error.middlewares.js

javascript

Verify
Run
Copy code
// step 9
import mongoose from "mongoose"

import { ApiError } from "../utils/ApiError.js"

const errorHandler = (err, req, res, next) =>  {
    let error = err

    if(!(error instanceof ApiError)){
        const statusCode = error.statusCode || error instanceof mongoose.Error ? 400 : 500

        const message = error.message || "Something went wrong"

        error = new ApiError(statusCode, message, error?.errors || [], err.stack)
    }

    const response = {
        ...error,
        message: error.message,
        ...(process.env.NODE_ENV === "development" ? {stack: error.stack} : {})
    }

    return res.status(error.statusCode).json(response)
}

export {errorHandler}
// multer.middlewares.js

javascript

Verify
Run
Copy code
// step 8
import multer from "multer";

// storing user sent data to our local folder
const storage = multer.diskStorage({
  destination: function (req, res, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    // Changing the name of file which user uploaded so that each file gets unique name.
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
    //   cb(null, file.originalname);
  },
});

export const upload = multer({
  storage,
});
// in controllers folder

// user.controllers.js

javascript

Verify
Run
Copy code
import { asyncHandler } from "../utils/asynchandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.models.js";
import { Video } from "../models/video.models.js"
import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const registerUser = asyncHandler(async (req, res) => {
  const { fullname, email, username, password } = req.body;

  // Validation
  if (
    [fullname, email, username, password].some((field) => field?.trim() === "")
  ) {
    throw new ApiError(400, "All fields are required.");
  }

  // Check if user exists
  const existedUser = await User.findOne({ $or: [{ username }, { email }] });

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists.");
  }

  // Get file paths
  const avatarLocalPath = req.files?.avatar?.[0]?.path;
  const coverLocalPath = req.files?.coverImage?.[0]?.path;

  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar file is missing");
  }

  // Upload to Cloudinary
  let avatar, coverImage;
  try {
    avatar = await uploadOnCloudinary(avatarLocalPath);
  } catch (error) {
    throw new ApiError(500, "Failed to upload avatar");
  }

  try {
    coverImage = await uploadOnCloudinary(coverLocalPath);
  } catch (error) {
    throw new ApiError(500, "Failed to upload cover image");
  }

  // Create user
  try {
    const user = await User.create({
      fullname,
      avatar: avatar?.url || "",
      coverImage: coverImage?.url || "",
      email,
      password,
      username: username.toLowerCase(),
    });

    const createdUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );

    if (!createdUser) {
      throw new ApiError(500, "Something went wrong while registering a user");
    }

    return res
      .status(201)
      .json(new ApiResponse(200, createdUser, "User registered successfully"));
  } catch (error) {
    if (avatar) await deleteFromCloudinary(avatar.public_id);
    if (coverImage) await deleteFromCloudinary(coverImage.public_id);

    throw new ApiError(
      500,
      "Something went wrong while registering a user, images were deleted"
    );
  }
});

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    user.accessToken = accessToken;

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "Something went wrong while generating tokens");
  }
};

const loginUser = asyncHandler(async (req, res) => {
  const { email, username, password } = req.body;

  // Validation
  if (!email && !username) {
    throw new ApiError(400, "Required field should be filled");
  }

  const user = await User.findOne({ $or: [{ username }, { email }] });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Validate password
  const isPasswordValid = await user.isPasswordValid(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    user._id
  );

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );

  if (!loggedInUser) {
    throw new ApiError(404, "User not found");
  }

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        { user: loggedInUser, accessToken, refreshToken },
        "User logged in successfully"
      )
    );
});

const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user.id,
    {
      $set: {
        refreshToken: undefined,
      },
    },
    { new: true }
  );
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };
  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User logged out successfully"));
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  // Retrieve refresh token from cookies or request body
  const incomingRefreshToken =
    req.cookies.refreshToken || req.body.refreshToken;
  if (!incomingRefreshToken) {
    throw new ApiError(401, "Refresh Token is required");
  }

  try {
    const decodedToken = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );

    const user = await User.findById(decodedToken?.id);
    if (!user) {
      throw new ApiError(401, "Invalid refresh token");
    }

    if (incomingRefreshToken !== user.refreshToken) {
      throw new ApiError(401, "Invalid refresh token");
    }

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    };

    const { accessToken, refreshToken: newRefreshToken } =
      await generateAccessAndRefreshToken(user._id);

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", newRefreshToken, options)
      .json(
        new ApiResponse(
          200,
          { accessToken, refreshToken: newRefreshToken },
          "Access Token refreshed successfully"
        )
      );
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while refreshing access token"
    );
  }
});

//// crud: create, read, update and delete

const changeCurrentPassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const user = await User.findById(req.user?._id);
  const isPasswordValid = await user.isPasswordCorrect(oldPassword);
  if (!isPasswordValid) {
    throw new ApiError(401, "Old password is incorrect");
  }

  user.password = newPassword;
  await user.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Password changed successfully"));
});

const getCurrentUser = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, req.user, "Current user details"));
});

const updateAccountDetails = asyncHandler(async (req, res) => {
  const { fullname, email } = req.body;
  if (!fullname || !email) {
    throw new ApiError(400, "Fullname and email are required");
  }

  const user = await User.findByIdAndUpdate(
    req.user?._id,
    {
      $set: {
        fullname,
        email: email,
      },
    },
    { new: true }
  ).select("-password -refreshToken");

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Account details updated successfully"));
});

const updateUserAvatar = asyncHandler(async (req, res) => {
  const Avatar = req.file?.path;

  if (!avatarLocalPath) {
    throw new ApiError(400, "File is required");
  }

  const avatar = await uploadOnCloudinary(avatarLocalPath);

  if (!avatar) {
    throw new ApiError(500, "Something went wrong while uploading avatar");
  }

  const user = await User.findByIdAndUpdate(
    req.user?._id,
    {
      $set: {
        avatar: avatar.url,
      },
    },
    { new: true }
  ).select("-password -refreshToken");

  res
    .status(200)
    .json(new ApiResponse(200, user, "Avatar updated successully"));
});

const updateUserCoverImage = asyncHandler(async (req, res) => {
  const coverLocalPath = req.file?.path;

  if (!coverLocalPath) {
    throw new ApiError(400, "File is required");
  }

  const coverImage = await uploadOnCloudinary(coverLocalPath);

  if (!coverImage) {
    throw new ApiError(500, "Something went wrong while uploading coverImage");
  }

  const user = await User.findByIdAndUpdate(
    req.user?._id,
    {
      $set: {
        coverImage: coverImage.url,
      },
    },
    { new: true }
  ).select("-password -refreshToken");

  res
    .status(200)
    .json(new ApiResponse(200, user, "CoverImage updated successully"));
});

const getUserChannelProfile = asyncHandler(async (req, res) => {
  const username = req.params;

  if (!username?.trim()) {
    throw new ApiError(400, "Username is required");
  }

  const channel = await User.aggregate([
    {
      $match: {
        username: username?.toLowerCase(),
      },
    },
    {
      $lookup: {
        from: "subscription",
        localField: "_id",
        foreignField: "channerl",
        as: "Subscriber",
      },
    },
    {
      $lookup: {
        from: "subscription",
        localField: "_id",
        foreignField: "subscriber",
        as: "subscribedTo",
      },
    },
    {
      $addFields: {
        subscribersCount: {
          $size: "$subscriber",
        },
        channelSubscribedToCount: {
          $size: "$subscribedTo",
        },
      },
    },
  ]);
});

const getWatchHistory = asyncHandler(async (req, res) => {
  const user = await User.aggregate([
    {
      $match:{
        _id: new mongoose.Types.ObjectId(req.user._id)
      }
    },
    {
      $lookup: {
        from: "Video",
        localField: "watchHistory",
        foreignField: "_id",
        as: "WatchHistory",
        pipeline: [
          {
            $lookup: {
              from: "User",
              localField: "owner",
              foreignField: "_id",
              as: "owner",
              pipeline: [
                {
                  $project:{
                    username: 1,
                    fullname: 1,
                    avatar: 1,
                  }
                }
              ]
            }
          },  // here all data is present in Owner in array form, for the easyness of frontend we are adding this extra property.
          {
            $addFields:{
              owner: {
                $first: "$owner"
              }
            }
          }
        ]

      }
    }
  ])
});


export {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  changeCurrentPassword,
  getCurrentUser,
  updateAccountDetails,
  updateUserAvatar,
  updateUserCoverImage,
  getUserChannelProfile,
  getWatchHistory,
};
// healthcheck.controller.js

javascript

Verify
Run
Copy code
// step 4
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asynchandler.js";

const healthcheck = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, "OK", "Health check passed"));
});

export { healthcheck };
with this backend code create multiple ejs files like profile.ejs, register.ejs, index.ejs, watchhistory.ejs, and many more also add few backend for video.models.js like controller and routes for it. If you want to do some modification in this code then you can but if code is correct then don't change it also render the ejs file in backend