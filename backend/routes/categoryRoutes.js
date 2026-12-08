import express from "express";
import Category from "../models/Category.js";
import { requireAdmin } from "../utils/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const categories = await Category.find({});
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    const category = await Category.create({
      ...req.body,
    });
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json(err);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    res.status(201).json(category);
  } catch (err) {
    console.error(err);
  }
});

router.put("/:id", requireAdmin, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
    });
    res.json(category);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
