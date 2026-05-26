const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend Server Running");
});

app.get("/pods", (req, res) => {

  res.json([
    {
      name: "frontend-pod",
      status: "Running"
    },
    {
      name: "backend-pod",
      status: "Running"
    },
    {
      name: "monitoring-pod",
      status: "Pending"
    }
  ]);

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});