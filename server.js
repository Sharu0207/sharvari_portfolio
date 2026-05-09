const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Schema
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

const Contact = mongoose.model("Contact", contactSchema);

// Contact Form Route
app.post("/contact", async (req, res) => {

    const newMessage = new Contact({
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    });

    await newMessage.save();

    res.send("Message Sent Successfully!");
});

// Open Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "portfolio.html"));
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});