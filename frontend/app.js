const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("form");
});

app.post("/submit", async (req, res) => {

    try {

        await axios.post(
            "http://backend:5000/submit",
            new URLSearchParams(req.body),
            {
                headers: {
                    "Content-Type":
                    "application/x-www-form-urlencoded"
                }
            }
        );

        res.send("Data sent successfully");

    } catch(error) {

        res.send("Error sending data");
    }
});

app.listen(3000, () => {
    console.log("Frontend running");
});
