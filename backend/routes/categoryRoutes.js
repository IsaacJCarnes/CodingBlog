import express from "express";
import Category from "../models/Category.js";
import { requireAdmin } from "../utils/auth.js";
import { sendFound } from "../utils/errors.js";

const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Category.find({}));
});

router.get("/:id", async (req, res) => {
  sendFound(res, await Category.findById(req.params.id), "Category");
});

router.post("/", requireAdmin, async (req, res) => {
  res.status(201).json(await Category.create(req.body));
});

router.put("/:id", requireAdmin, async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  sendFound(res, category, "Category");
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  sendFound(res, category && { message: "Category deleted!" }, "Category");
});

export default router;
