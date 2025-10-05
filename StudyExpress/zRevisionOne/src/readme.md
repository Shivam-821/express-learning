create all required folder

step 1: 
    # connect database professionally
    1. go to app.js import express then app = express(), then export {app}
    2. go to .env of first folder and write PORT=3000
    3. now go to index.js, import app, dotenv then config dotenv then make PORT and then do app.listen().

    4. who should be able to contect to us: for this we will use cors and express middleware.

step 2: 
    # connect to database
    1. firstly sign in to mongodb then create cluster and then connect through compass and copy the url and paste it to MONGODB_URI in .env

    2. go to constants.js and write the desired name of your database there
        export const DB_NAME = mydb
    3. go to db folder and create a file index.js and import DB_NAME and mongoose in it.
    -- consider db as a continent so it takes time to connect and also there may be a possiblity of connection error.
    => for this use async and await and try and catch.
    -- export default connectDB

    4. go to src index.js and import connectDB
    ---- then write connectDB().then(app.listen()).catch((err) => console.log(err))

step 3: 
    # standarized error and response from server
    1. asynchandler
    2. ApiResponse(class)
    3. ApiError(class which extend Error)
    -- create all three files in utils folder

step 4: 
    # Health check Route
    1.A health check route is typically an endpoint in a web application or API that allows developers and system administrators to verify the status and help of the application.

    2. for this go to controller folder and create healthcheck.controllers.js file in it and export {healthcheck}
    --- Each control gets its own route handler
    3. go to routes folder and create a file healthcheck.route.js
    import {Router} from "express" and healthcheck
    -- const router = Router()
    -- router.route("/").get(healthcheck)
    -- export default route

step 5: 
    # Building models in MongoDB
    1. go to models folder and create all __.models.js file
    2. like in user.models.js 
    -- import mongoose, {Schema} from "mongoose"
    -- const userSchema = new Schema(
        {
            ...................
        }
        .................
        ..................
        // for data association: type: Schema.Types.ObjectId,
                                 ref: "User"
    )
    3. you can add plugin of mongooseAggregate from "" for that you need to install it first using npm i ......

step 6:
    # Hooks and methods
    -- prehook, posthook

    // methods in mongoose: we can add method using Schema and then it will be considered as a part of Schema.

    1. to encrypt user password before saving it to db: for this we use a package bcrypt.
    -- for this we use pre hook middleware.
    => go to user.models.js:
        -- userSchema.pre("Save", async function(next){
            if(!this.isModified("password")) return next();
            this.password = await bcrypt.hash(this.password, 10);
            next()
        })
    => after encryption no one knows the password
    --- but to verify the password during login we need a password which is saved in db.
    -- for this there is a function in bcrypt: compare() => use await
    userSchema.methods.isPasswordCorrect = async function(password){
        return await bcrypt.compare(password, this.password)
    }

step 7: 
    # Generating refresh and access token (JWT: Json web token)