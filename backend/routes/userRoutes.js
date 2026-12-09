import express from "express";
import jwt from "jsonwebtoken";
import { authMiddleware } from "../utils/auth.js";
import User from "../models/User.js";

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
      return res
        .status(400)
        .json({ message: "Username or email is already in use" });
    }
    throw err;
  }
});

router.post("/login", async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email: req.body.email });
  const correctPw = user && (await user.isCorrectPassword(req.body.password));

  if (!correctPw) {
    return res.status(400).json({ message: "Incorrect email or password" });
  }

  res.json(withToken(user));
});

// Adds or removes a document in the logged in user's favorites using MongoDB update operators
const updateFavorites = (operator) => async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { [operator]: { favorites: req.params.id } },
    { returnDocument: "after" },
  );
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user.favorites);
};

router.put("/favorites/:id", authMiddleware, updateFavorites("$addToSet"));
router.delete("/favorites/:id", authMiddleware, updateFavorites("$pull"));

export default router;
