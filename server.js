const express = require("express")
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
require('dotenv').config()


const DB_URL= process.env.DB_URL
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

const authRouter = require('./routes/authRoutes')
const demoRouter = require('./routes/demoRoute')

app.use("/uploads", express.static("uploads"));
app.use("/api",authRouter)
app.use("/auth",demoRouter)


mongoose.connect(DB_URL)
.then(()=> console.log("db connected"))
.catch((error)=> console.log("error connection",error))

app.listen(PORT, () => {
    console.log("listen :", PORT);
}) 

