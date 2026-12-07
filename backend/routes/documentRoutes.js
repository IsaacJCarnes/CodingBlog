import express from "express";
import Document from "../models/Document.js";
import { authMiddleware } from "../utils/auth.js";

const router = express.Router();

//router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const bookmarks = await Document.find({});
    res.status(200).json(bookmarks);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const bookmark = await Document.findById(req.params.id);
    res.status(201).json(bookmark);
  } catch (err) {
    console.error(err);
  }
});

router.post("/", async (req, res) => {
  try {
    const document = await Document.create({
      ...req.body,
    });
    res.status(201).json(document);
  } catch (err) {
    res.status(400).json(err);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const document = await Document.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
      },
    );

    res.json(document);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);
    res.json({ message: "Document deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
