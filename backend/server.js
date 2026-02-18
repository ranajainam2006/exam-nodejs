const express = require('express');
const app = express()
require("dotenv").config()
const cors = require("cors")
const port = process.env.PORT || 5000
require("./config/db")


app.use(express.json())
app.use(express.urlencoded())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.get("/", (req, res) => {
    res.send("Server is running")
})

const projectRoute = require("./routes/project.route")
const taskRoute = require("./routes/task.route")
const userRoute = require("./routes/user.route")
const categoryRoute = require("./routes/category.route")
const postRoute = require("./routes/post.route")


app.use("/api/projects", projectRoute)
app.use("/api/tasks", taskRoute)
app.use("/api/user", userRoute)
app.use("/api/category", categoryRoute)
app.use("/api/post", postRoute)


app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})