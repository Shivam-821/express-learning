import { asyncHandler } from "../utils/asynchandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Video } from "../models/video.models.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const uploadVideo = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    const videoFile = req.files?.videoFile[0]?.path;
    const thumbnail = req.files?.thumbnail[0]?.path;

    if (!videoFile || !thumbnail) {
        throw new ApiError(400, "Video file and thumbnail are required");
    }

    const video = await uploadOnCloudinary(videoFile);
    const thumb = await uploadOnCloudinary(thumbnail);

    if (!video || !thumb) {
        throw new ApiError(500, "Failed to upload video or thumbnail");
    }

    const newVideo = await Video.create({
        videoFile: video.url,
        thumbnail: thumb.url,
        title,
        description,
        owner: req.user._id,
    });

    return res
        .status(201)
        .json(new ApiResponse(200, newVideo, "Video uploaded successfully"));
});

const getVideoById = asyncHandler(async (req, res) => {
    const video = await Video.findById(req.params.id);
    if (!video) {
        throw new ApiError(404, "Video not found");
    }
    return res.render("video", { video });
});

export { uploadVideo, getVideoById };