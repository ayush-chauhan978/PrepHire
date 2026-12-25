const express = require('express')
const authrouter = express.Router()
const authcontroller = require("../controller/auth.controller.js")
const authmiddleware = require("../middleware/auth.middleware.js")
const upload = require("../middleware/file.middleware.js")
const analyzeResume = require("../controller/resume.controller.js")


authrouter.post("/register",authcontroller.userregister)
authrouter.post("/login",authcontroller.logincontroller)

authrouter.get("/logout",authcontroller.logoutcontrol)
authrouter.get("/get-me",authmiddleware.authuser,authcontroller.getme)

authrouter.get("/:category",authmiddleware.authuser,authcontroller.getdsa)
authrouter.post("/analyze",authmiddleware.authuser,upload.single("resume"),analyzeResume)


module.exports = authrouter
