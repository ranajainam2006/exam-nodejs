const Project = require("../model/project.model")

exports.createProject = async (req, res) => {
  try {
    const { name } = req.body
    await Project.create({ name })
      .then(() => {
        res.json({
          success: true,
          message: "Project Created Successfully",
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Project Creation Failed",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Project Creation Failed",
    })
  }
}

exports.getProjects = async (req, res) => {
  try {
    await Project.find()
      .then((records) => {
        res.json({
          success: true,
          records,
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Project not found",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Project not found",
    })
  }
}

exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params
    await Project.findByIdAndDelete(id)
      .then(() => {
        res.json({
          success: true,
          message: "Project Deleted Successfully!",
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Project Delete Failed!",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Project Delete Failed!",
    })
  }
}

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params
    const { name } = req.body
    await Project.findByIdAndUpdate(id, { name })
      .then(() => {
        res.json({
          success: true,
          message: "Project Updated Successfully",
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Project Update Failed",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Project Update Failed",
    })
  }
}


