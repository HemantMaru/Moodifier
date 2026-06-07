const express = require("express");
const songModel = require("../models/song.model");
const songRouter = express.Router();
const songController = require("../controllers/song.controller");
const upload = require("../middleware/upload.middleware");
songRouter.post("/", upload.single("song"), songController.createSong);
songRouter.get("/getsongs", songController.getSong);

module.exports = songRouter;
