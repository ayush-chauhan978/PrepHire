const usermodel = require("../model/user.model.js")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const blacklistmodel = require("../model/blacklist.model.js")
const {Theorymodel} = require("../model/quiz.model.js")

async function userregister(req, res) {
    const { username, email, password } = req.body

    if (!email || !username || !password) {
        return res.status(400).json({
            message: "Please provide the information"
        })
    }

    const alreadyexist = await usermodel.findOne({
        $or: [{ username }, { email }]
    })

    if (alreadyexist) {
        return res.status(400).json({
            message: "Already exist"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await usermodel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_KEY,
        { expiresIn: "1d" }
    )

    res.cookie("token", token,{
        httpOnly:true,
        secure:true,
        sameSite:"none",
        path:"/"
    })

    res.status(201).json({
        message: "User created",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


async function logincontroller(req, res) {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: "Enter valid username or password"
        })
    }

    const userexist = await usermodel.findOne({ email })

    if (!userexist) {
        return res.status(400).json({
            message: "Invalid  username or password"
        })
    }

    const ispass = await bcrypt.compare(password, userexist.password)

    if (!ispass) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: userexist._id, username: userexist.username },
        process.env.JWT_KEY,
        { expiresIn: "1d" }
    )
    res.cookie("token", token,{
        httpOnly:true,
        secure:true,
        sameSite:"none"
    })

    return res.status(201).json({
        message: "User Logged Successfully",
        user: {
            id: userexist._id,
            username: userexist.username,
            email: userexist.email
        }
    })
}

async function logoutcontrol(req,res){
    const token = req.cookies.token

    if(token){
        await blacklistmodel.create({token})
    }

    res.clearCookie("token")
    
    res.status(200).json({
        message:"Token is cleared"        
    })
}


async function getme(req,res){
    const user = await usermodel.findById(req.user.id)

    return res.status(200).json({
        message:"User details fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

async function getdsa(req, res) {
    try {
        const category = req.params.category.toUpperCase();

        const total = await Theorymodel.countDocuments();

        const matching = await Theorymodel.countDocuments({
            category: category
        });

        console.log("Database:", Theorymodel.db.name);
        console.log("Collection:", Theorymodel.collection.name);
        console.log("Total questions:", total);
        console.log("Matching questions:", matching);

        const data = await Theorymodel.find({
            category: category
        });

        return res.status(200).json(data);

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: err.message
        });
    }
}

module.exports = {
    userregister,
    logincontroller,
    logoutcontrol,
    getme,
    getdsa
}