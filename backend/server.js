const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config()
const authRoutes = require("./routes/auth")
const courseRoutes = require("./routes/course")

const app = express()
app.use(express.json())
app.use(cors())


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Error connecting to MongoDB:", err));

app.get("/", (req,res) => {
    res.json({message:"Welcome to the API"})
})


app.use("/auth", authRoutes)
app.use("/courses", courseRoutes)

app.listen(5000, () => {
    console.log("Server is running on port 5000")
})