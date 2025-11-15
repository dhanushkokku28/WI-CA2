const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());

const FILE = "notes.json";
let notes = [];

if (fs.existsSync(FILE)) {
  notes = JSON.parse(fs.readFileSync(FILE));
}

app.post("/add", (req, res) => {
  const { title, content } = req.body;
  notes.push({ title, content });
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2));
  res.json({ message: "Note added", notes });
});

app.get("/all", (req, res) => {
  res.json(notes);
});

app.listen(3000, () => console.log("Note-Taking API running on port 3000"));