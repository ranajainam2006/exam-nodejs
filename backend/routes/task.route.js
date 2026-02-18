const { createTask, getTasks, deleteTask, updateTask } = require("../controller/task.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, createTask)
router.get("/", verifyUser, getTasks)
router.delete("/:id", verifyUser, deleteTask)
router.put("/:id", verifyUser, updateTask)

module.exports = router


