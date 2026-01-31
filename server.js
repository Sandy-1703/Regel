const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Serve all frontend files (HTML, JS, CSS, images)
app.use(express.static(__dirname));


// ---------- TEST ROUTE ----------
app.get("/test", (req, res) => {
    res.send("SERVER IS WORKING");
});


// ---------- REGISTER API ----------
app.post("/register", (req, res) => {

    const newUser = req.body;
    let users = [];

    if (fs.existsSync("user.json")) {
        const data = fs.readFileSync("user.json", "utf-8");
        users = data ? JSON.parse(data) : [];
    }

    users.push(newUser);

    fs.writeFileSync("user.json", JSON.stringify(users, null, 2));

    res.json({ message: "User saved successfully" });
});


// ---------- LOGIN API ----------
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!fs.existsSync("user.json")) {
        return res.json({ success: false });
    }

    const data = fs.readFileSync("user.json", "utf-8");
    const users = data ? JSON.parse(data) : [];

    const userFound = users.find(
        user => user.email === email && user.password === password
    );

    if (userFound) {
        res.json({
            success:true,
            username:userFound.username
        })
    } else {
        res.json({ success: false });
    }
});


// ---------- HOME PAGE ----------
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "register.html"));
});


// ---------- START SERVER ----------
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
