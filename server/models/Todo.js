const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    boardId: { type: mongoose.Schema.Types.ObjectId, ref: "Board" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Todo", todoSchema);
