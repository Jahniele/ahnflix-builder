// server.cjs
console.log("SERVER STARTING...");

const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs-extra");
const fsNode = require("fs");
const path = require("path");
const axios = require("axios");
const archiver = require("archiver");

// ✅ Import AI generator
const { generateFromInput } = require("./ai-netlify.cjs");

// ⚠️ Your Netlify token
const NETLIFY_TOKEN = "nfp_LEnFW84aMLcRXc8zb4a4y3Tafsoq5qAq7857";

const app = express();
app.use(bodyParser.json({ limit: "20mb" }));

// 🚀 Deploy function
async function deployToNetlify(folderPath) {
  const zipPath = folderPath + ".zip";

  // Create ZIP
  const output = fsNode.createWriteStream(zipPath);
  const archive = archiver("zip", { zlib: { level: 9 } });
  archive.pipe(output);
  archive.directory(folderPath, false);
  await archive.finalize();

  return new Promise((resolve, reject) => {
    output.on("close", async () => {
      try {
        const zipData = fsNode.readFileSync(zipPath);

        // Create new site
        const site = await axios.post(
          "https://api.netlify.com/api/v1/sites",
          {},
          { headers: { Authorization: `Bearer ${NETLIFY_TOKEN}` } }
        );

        const siteId = site.data.id;

        // Deploy ZIP
        const deploy = await axios.post(
          `https://api.netlify.com/api/v1/sites/${siteId}/deploys`,
          zipData,
          {
            headers: {
              "Content-Type": "application/zip",
              Authorization: `Bearer ${NETLIFY_TOKEN}`,
            },
          }
        );

        resolve(deploy.data.ssl_url);
      } catch (err) {
        console.error("Netlify ERROR:", err.response?.data || err.message);
        reject(err);
      }
    });
  });
}

// 🧠 Dashboard
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>AI Netlify v5 PRO+</title></head>
<body style="font-family:Arial;background:#111;color:white;padding:20px;">
<h1>AI Netlify v5 PRO+</h1>
<input id="name" placeholder="Project Name"><br>
<textarea id="instr" placeholder="Instructions"></textarea><br>
<button onclick="build()">Build & Deploy</button>
<p id="result"></p>

<script>
async function build(){
  const name = document.getElementById("name").value.trim();
  const instr = document.getElementById("instr").value.trim();
  if(!name){ alert("Project Name is required"); return; }
  document.getElementById("result").innerText="Building...";

  const res = await fetch("/build", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({projectName:name,instructions:instr})
  });

  const data = await res.json();
  document.getElementById("result").innerHTML = data.url
    ? "✅ Live URL: <a href='"+data.url+"' target='_blank'>"+data.url+"</a>"
    : "❌ "+data.message;
}
</script>
</body>
</html>
  `);
});

// 🔥 Build & Deploy
app.post("/build", async (req, res) => {
  const { projectName, instructions } = req.body;
  if (!projectName) return res.json({ message: "Project name required" });

  const projectFolder = path.join(__dirname, projectName);
  fs.ensureDirSync(projectFolder);

  // Generate website HTML
  const { html } = generateFromInput(projectName, instructions);

  fs.writeFileSync(path.join(projectFolder, "index.html"), html);

  // Netlify files
  fs.writeFileSync(path.join(projectFolder, "_headers"), "/*\n  Content-Type: text/html; charset=utf-8\n");
  fs.writeFileSync(path.join(projectFolder, "_redirects"), "/* /index.html 200\n");

  try {
    const url = await deployToNetlify(projectFolder);
    res.json({ url });
  } catch (err) {
    res.json({ message: "Deploy failed. Check token or internet." });
  }
});

// 🚀 Start server
app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));