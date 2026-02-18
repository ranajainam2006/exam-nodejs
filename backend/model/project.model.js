const mongoose = require("mongoose")

const ProjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Project name is required!"],
      trim: true,
      unique: [true, "Project Already Exists!"],
    },
  },
  { timestamps: true },
)

const Project = mongoose.model("Project", ProjectSchema)
module.exports = Project


