import mongoose, { Schema } from "mongoose";

const documentSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
});

const Document = mongoose.model("Document", documentSchema);

export default Document;
