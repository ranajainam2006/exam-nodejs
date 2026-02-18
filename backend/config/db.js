const mongoose = require("mongoose")

const mongoUrl = process.env.MONGO_URL || "mongodb://localhost:27017/task-manager"

exports.dbConfig = mongoose.connect(mongoUrl)

    .then(() => {
        console.log("connect MongoDB")
    })
    .catch((err) => {
        console.log(`err : ${err}`)
    })