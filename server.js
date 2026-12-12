const express = require("express");
const app = express();
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    if(weight <= 0 || height <= 0 || !Number.isFinite(weight) || !Number.isFinite(height)){
        return res.status(400).send("Invalid weight or height");
    }
    const bmi = weight/height**2;
    let category;
    let color;
    if(bmi < 18.5){
        category = "underweight";
        color = "blue";
    } else if(bmi < 25){
        category = "Normal weight";
        color = "green";
    } else if(bmi < 30){
        category = "Overweight";
        color = "orange";
    } else{
        category = "Obesity";
        color = "red";
    }
    console.log(weight)
    console.log(height)
    console.log(bmi.toFixed(4));
    res.send(`
        <link rel="stylesheet" href="/style.css">
        <h2 style="color: ${color}">Your BMI: ${bmi.toFixed(4)}</h2> 
        <p style ="color: ${color}">Category: ${category}</p>
        <a href="/"> Calculate again </a>
    `);
})
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
})
app.listen(3000, () => {
    console.log("Server is running!");
});