import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  hasPage: {
    type: Boolean,
    default: true,
  },
  expandable: {
    type: Boolean,
    default: true,
  },
  categoryParent: {
    type: Schema.Types.ObjectId,
    ref: "Category",
    required: false,
  },
});

const Category = mongoose.model("Category", categorySchema);

export default Category;
