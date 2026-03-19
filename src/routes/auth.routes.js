const { Router } = require("express");
const authController = require("../controllers/auth.controller");

const authRouter = Router(); // Create a new router instance for authentication routes

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description Login a user with eail and password, returns a JWT token in a cookie
 * @access Public
 */
authRouter.post("/login", authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description Logout a user by blacklisting the token, the token will be added to the blacklist collection in the database, and the cookie will be cleared
 * @access Public
 */
authRouter.get("/logout", authController.logoutUserController);

module.exports = authRouter;
