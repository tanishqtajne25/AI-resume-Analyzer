const userModel = require("../models/user.model");
const tokenBlacklistModel = require("../models/blacklist.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @route POST /api/auth/register
 * @access Public   
 */
async function registerUserController(req, res) {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ {username}, {email} ]
    })

    if (isUserAlreadyExists){
        return res.status(400).json({
            message: "User already exists in database"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id, username: user.username }, // payload of the token, we can add any information we want to it, but usually we add the user id and username
        process.env.JWT_SECRET,
        { expiresIn: "1d"} // the token will expire in 1 day, after that the user will have to login again to get a new token
    )

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

/**
 * @name loginUserController
 * @description login a user , expects email and password in the request body
 * @route POST /api/auth/login
 * @access Public
 */
async function loginUserController(req, res){
    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign( // this second token is for  the login route, we can set different expiration time for the token if we want, for example we can set it to 7 days for the login route and 1 day for the register route
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )

    res.cookie("token", token)
    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name logoutUserController
 * @description logout a user by blacklisting the token
 * @route GET /api/auth/logout
 * @access Public
 */
async function logoutUserController(req, res){
    const token = req.cookies.token

    if(token){
        await tokenBlacklistModel.create({ token }) // we add the token to the blacklist collection in the database, so that we can check if the token is blacklisted or not in the authentication middleware
    }

    res.clearCookie("token") // we clear the cookie from the client side, so that the user will have to login again to get a new token
    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the currently logged in user's information, expects a valid JWT token in the cookie, the token will be verified and decoded to get the user's information
 * @access Private
 */
async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {
    registerUserController,
    logoutUserController,
    loginUserController,
    getMeController
}