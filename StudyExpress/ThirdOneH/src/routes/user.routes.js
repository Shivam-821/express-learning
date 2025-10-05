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
router
    .route("/registerregistration page")
    .post(
        upload.fields([
            {
                name: "avatar",
                maxCount: 1,
            },
            {
                name: "coverImage",
                maxCount: 1,
            },
        ]),
        registerUser
    );

// Login route
router
    .route("/login")
    .get((req, res) => {
        // Render the login page
        return res.render("login");
    })
    .post(loginUser);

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
