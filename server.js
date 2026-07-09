const express = require("express");
const path = require("path");
const app = express();

const port = process.env.PORT || 5000;
const dist = path.join(__dirname, "dist");

app.get("/api/health", (req, res) => {
  return res.status(200).send({ status: "ok" });
});

app.use(express.static(dist));

app.get("*", (req, res) => {
  res.sendFile(path.join(dist, "index.html"), (err) => {
    if (err) res.status(404).send({ message: "Not found. Run `npm run build` first." });
  });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log("Listening on " + port);
  });
}

module.exports = app;
