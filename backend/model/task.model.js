const mongoose = require("mongoose")

const TaskSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: [true, "Project is required!"],
    },
    title: {
      type: String,
      required: [true, "Task title is required!"],
      trim: true,
    },
    dueDate: {
      type: String,
      required: [true, "Due date is required!"],
    },
    description: {
      type: String,
      default: "",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["todo", "in_progress", "done"],
      default: "todo",
    },
    assignee: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
)

const Task = mongoose.model("Task", TaskSchema)
module.exports = Task


