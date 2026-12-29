require('dotenv').config()
const express = require('express')
const connectDB=require('./config/database')
const app = express()
const authrouter = require('./routes/auth.routes')
const cookieParser = require('cookie-parser')
const cors = require('cors')


connectDB()

app.use(cors({
    origin:["http://localhost:5173",
        "https://prep-hire-theta.vercel.app"
    ],
    credentials:true 
}))

app.use(express.json())

app.use(cookieParser())
app.use("/api/auth",authrouter)



module.exports = app;

