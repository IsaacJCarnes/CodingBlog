// Sanitize errors for the frontend
export function errorHandler(err, req, res, next) {
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id" });
  }
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(({ message }) => message);
    return res.status(400).json({ message: messages.join(" ") });
  }
  if (err.code === 11000) {
    return res.status(400).json({ message: "That value is already in use" });
  }
  // Errors from express itself, like a malformed JSON body
  if (err.status && err.status < 500) {
    return res.status(err.status).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
}

// Sends the found item, or a 404 when it was not found
export function sendFound(res, item, name) {
  if (!item) {
    return res.status(404).json({ message: `${name} not found` });
  }
  res.json(item);
}
