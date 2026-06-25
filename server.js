const mongoose = require("mongoose");
require("dotenv").config();

mongoose
.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((err) => {
    console.log("MongoDB not connected", err);
})