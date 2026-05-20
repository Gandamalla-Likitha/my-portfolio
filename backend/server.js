const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

app.get("/add", (req, res) => {
  res.send("Project Added Successfully");
});

app.get("/projects", (req, res) => {

  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Full Stack Portfolio Project",
      githubLink: "https://github.com/"
    }
  ];

  res.json(projects);

});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});