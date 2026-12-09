import express from "express";
import Document from "../models/Document.js";
import { requireAdmin } from "../utils/auth.js";
import { sendFound } from "../utils/errors.js";

// Anyone can read, only admins can change anything.
// Express 5 passes errors from async handlers to the error handler.
const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Document.find({}));
});

router.get("/:id", async (req, res) => {
  sendFound(res, await Document.findById(req.params.id), "Document");
});

router.post("/", requireAdmin, async (req, res) => {
  res.status(201).json(await Document.create(req.body));
});

router.put("/:id", requireAdmin, async (req, res) => {
  const document = await Document.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  sendFound(res, document, "Document");
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const document = await Document.findByIdAndDelete(req.params.id);
  sendFound(res, document && { message: "Document deleted!" }, "Document");
});

export default router;
