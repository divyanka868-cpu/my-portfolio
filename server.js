
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/contact", (req, res) => {
  const msg = req.body;
  const file = path.join(__dirname, "messages.json");
  let messages = [];

  if (fs.existsSync(file)) {
    try {
      messages = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (e) {
      messages = [];
    }
  }

  messages.push({ ...msg, date: new Date().toISOString() });
  fs.writeFileSync(file, JSON.stringify(messages, null, 2));
  res.json({ message: "Message sent successfully!" });
});

app.listen(PORT, () => console.log(` Server running at http://localhost:${PORT}`));
