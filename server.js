const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "project.html"));
});

app.get("/category", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "category.html"));
});

app.get("/quiz", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "quiz.html"));
});

app.get("/result", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "result.html"));
});

app.listen(3000, () => {
    console.log("서버 실행 : http://localhost:3000");
});