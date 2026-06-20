const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      enum: ["CREATED", "UPDATED", "COMPLETED", "DELETED", "RESTORED"],
      required: true,
    },
    taskTitle: {
      type: String, // store title at time of action, in case task is later removed
    },
  },
  { timestamps: true }
);

const History = mongoose.model("History", historySchema);

module.exports = History;
