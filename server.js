const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/location", (req, res) => {
  console.log("LOCATION RECEIVED:", req.body);
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
