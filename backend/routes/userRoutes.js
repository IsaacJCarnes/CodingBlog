import express from "express";
import jwt from "jsonwebtoken";
import { authMiddleware } from "../utils/auth.js";


// bring in our auth middleware
import User from "../models/User.js";

// setup our JWT Token secret & expiration time
const secret = process.env.JWT_SECRET;
const expiration = "2h";

const router = express.Router();

// The user fields shared with the client
const toPayload = ({ _id, username, email, isAdmin, favorites }) => ({
  _id,
  username,
  email,
  isAdmin,
  favorites,
});

// The user fields plus a signed token holding them
const withToken = (user) => {
  const payload = toPayload(user);
  const token = jwt.sign({ data: payload }, secret, { expiresIn: expiration });
  return { token, user: payload };
};



router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(withToken(user));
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

    res.json(withToken(user));
  } catch (err) {
    console.log(err);
    res.status(500).send("Error: " + err.message);
  }
});

// Adds or removes a document in the logged in user's favorites using MongoDB update operators
const updateFavorites = (operator) => async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { [operator]: { favorites: req.params.id } },
      { returnDocument: "after" },
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user.favorites);
  } catch (err) {
    res.status(500).json(err);
  }
};

router.put("/favorites/:id", authMiddleware, updateFavorites("$addToSet"));
router.delete("/favorites/:id", authMiddleware, updateFavorites("$pull"));

export default router;
