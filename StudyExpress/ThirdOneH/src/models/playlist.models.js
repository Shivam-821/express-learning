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
