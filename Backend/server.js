// this file is for starting the server and connecting to the database

const app = require("./src/app");
const connectToDB = require("./src/config/database");
require("dotenv").config();

connectToDB();

app.listen(3000, () => {
    console.log("Server is running on port 3000 : http://localhost:3000");
})

