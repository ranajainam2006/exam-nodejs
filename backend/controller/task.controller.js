const Task = require("../model/task.model")

exports.createTask = async (req, res) => {
  try {
    const { project, title, dueDate, description, priority, status, assignee } = req.body
    console.log("[createTask] payload:", req.body)
    const task = await Task.create({ project, title, dueDate, description, priority, status, assignee })
    return res.json({
      success: true,
      message: "Task Created Successfully",
      record: task,
    })
  } catch (error) {
    console.error("[createTask] error:", error)
    res.status(500).json({
      success: false,
      message: error.message || "Task Creation Failed",
      error: error.message,
    })
  }
}

exports.getTasks = async (req, res) => {
  try {
    await Task.find().populate("project")
      .then((records) => {
        res.json({
          success: true,
          records,
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Task not found",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Task not found",
    })
  }
}

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params
    await Task.findByIdAndDelete(id)
      .then(() => {
        res.json({
          success: true,
          message: "Task Deleted Successfully",
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Task Delete Failed",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Task Delete Failed",
    })
  }
}

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params
    const { project, title, dueDate, description, priority, status, assignee } = req.body

    await Task.findByIdAndUpdate(id, { project, title, dueDate, description, priority, status, assignee })
      .then(() => {
        res.json({
          success: true,
          message: "Task Updated Successfully",
        })
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message || "Task Update Failed",
        })
      })
  } catch (error) {
    res.json({
      success: false,
      message: error.message || "Task Update Failed",
    })
  }
}


