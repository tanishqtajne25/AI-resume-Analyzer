// this file is for setting up the express app and middlewares, and exporting the app to be used in server.js

const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

/* require all the routes here */
const authRouter = require("./routes/auth.routes");

/* using all the routes here  */ 
app.use("/api/auth", authRouter); // all routes related to authentication will be prefixed with /api/auth



module.exports = app;