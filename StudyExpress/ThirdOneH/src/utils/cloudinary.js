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
