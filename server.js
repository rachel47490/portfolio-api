const express = require("express");
const projects = require("./projects.json"); // load the data file

const app = express();
const PORT = process.env.PORT || 3000; // no hardcoded port

// GET /api/projects  and  /api/projects?tech=css
app.get("/api/projects", (req, res) => {
  const tech = (req.query.tech || "").trim().toLowerCase();

  let result = projects;
  if (tech) {
    result = projects.filter((p) =>
      p.techStack.some((t) => t.toLowerCase() === tech)
    );
  }

  res.json({ success: true, count: result.length, data: result });
});

// Unknown routes return JSON too
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));