const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Production Ready Microservice"
  });
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});