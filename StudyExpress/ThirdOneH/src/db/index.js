// step 2
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

// just assume mongodb is another continent so you need to wait for connecting to it, so write async and await and there may be a chance of error so always use try and catch.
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
