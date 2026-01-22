require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentroutes");

const app = express();
app.use(express.json());
app.use(express.static('public')); 

// Connect MongoDB
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/students", studentRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});


//✅ CRUD
// ✅ Schema
// ✅ Collection
// ✅ Document
// ✅ Validation
// ✅ MongoDB with Express
// ✅ MongoDB with JavaScript (via Mongoose)
// ✅ REST API

// Frontend: HTML + CSS + Vanilla JavaScript
// Backend: Node.js + Express.js
// Database: MongoDB (via Mongoose)