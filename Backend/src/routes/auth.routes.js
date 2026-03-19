const { Router } = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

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

/**
 * @route GET /api/auth/get-me
 * @description Get the currently logged in user's information, expects a valid JWT token in the cookie, the token will be verified and decoded to get the user's information, if the token is valid and not blacklisted, the user's information will be returned in the response
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController) // we use the authMiddleware to protect this route, so that only authenticated users can access it, the authMiddleware will verify the token and check if it's blacklisted or not, if the token is valid and not blacklisted, it will add the user's information to the request object and call the next middleware, which is the getMeController in this case

module.exports = authRouter;
