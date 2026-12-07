import express from "express";
import jwt from "jsonwebtoken";
import { authMiddleware } from "../utils/auth.js";


// bring in our auth middleware
import User from "../models/User.js";

// setup our JWT Token secret & expiration time
const secret = process.env.JWT_SECRET;
const expiration = "2h";

const router = express.Router();



router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);
    const payload = {
      _id: user._id,
      username: user.username,
      email: user.email,
    };
    res.status(201).json(payload);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).send("Username or email is already in use");
    }
    res.status(500).send("Something went wrong: " + err.message);
  }
});

router.post("/login", async (req, res) => {
  try {
    if (!req.body.email || !req.body.password) {
      throw new Error("Incomplete Data from request.");
    }
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(400).json({ message: "Incorrect email or password" });
    }

    const correctPw = await user.isCorrectPassword(req.body.password);

    if (!correctPw) {
      return res.status(400).json({ message: "Incorrect email or password" });
    }

    const payload = {
      _id: user._id,
      username: user.username,
      email: user.email,
    };

    const token = jwt.sign({ data: payload }, secret, {
      expiresIn: expiration,
    });

    res.json({ token, user: payload });
  } catch (err) {
    console.log(err);
    res.status(500).send("Error: " + err.message);
  }
});

router.put("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    const favorite = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
      },
    );

    res.json(bookmark);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    const bookmark = await Bookmark.findByIdAndDelete(req.params.id);
    res.json({ message: "Bookmark deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
