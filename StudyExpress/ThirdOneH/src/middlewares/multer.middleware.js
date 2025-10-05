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
