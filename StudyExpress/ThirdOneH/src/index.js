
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