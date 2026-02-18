const { createProject, getProjects, deleteProject, updateProject } = require("../controller/project.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, createProject)
router.get("/", verifyUser, getProjects)
router.delete("/:id", verifyUser, deleteProject)
router.put("/:id", verifyUser, updateProject)

module.exports = router


