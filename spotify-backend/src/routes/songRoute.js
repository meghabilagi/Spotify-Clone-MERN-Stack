import express from "express";
import upload from "../middleware/multer.js";
import { addSong, listSong, removeSong } from "../controllers/songController.js";

const songRouter = express.Router();

// Upload both audio and image
songRouter.post(
  "/add",
  upload.fields([
    { name: "audio", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  addSong
);

// List all songs
songRouter.get("/list", listSong);

// Remove a song
songRouter.delete("/remove/:id", removeSong);

export default songRouter;
