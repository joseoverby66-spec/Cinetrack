const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("watchlist");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.json(user.watchlist);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not load watchlist.",
    });
  }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { tmdbId, title, posterPath, mediaType } = req.body;

    if (!tmdbId || !title) {
      return res.status(400).json({
        message: "Movie ID and title are required.",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    const alreadyAdded = user.watchlist.some(
      (item) =>
        item.tmdbId === Number(tmdbId) &&
        item.mediaType === (mediaType || "movie")
    );

    if (alreadyAdded) {
      return res.status(400).json({
        message: "This title is already in your watchlist.",
      });
    }

    user.watchlist.push({
      tmdbId: Number(tmdbId),
      title,
      posterPath: posterPath || "",
      mediaType: mediaType || "movie",
    });

    await user.save();

    res.status(201).json(user.watchlist);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not add title to watchlist.",
    });
  }
});

router.delete("/:tmdbId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    user.watchlist = user.watchlist.filter(
      (item) => item.tmdbId !== Number(req.params.tmdbId)
    );

    await user.save();

    res.json(user.watchlist);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Could not remove title from watchlist.",
    });
  }
});

module.exports = router;