
const express = require("express");
const cors = require("cors");
const data = require("./data");

const app = express();
app.use(cors());

app.get("/items", (req, res) => {
  const q = (req.query.q || "").toLowerCase();

  res.json(
    data.filter(x => x.title.toLowerCase().includes(q))
  );
});

app.listen(3000, () => console.log("API running"));
