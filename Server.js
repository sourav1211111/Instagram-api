const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();

// Middleware
app.use(express.json());

// CORS (allow your Netlify frontend)
app.use(cors({
  origin: "https://instdownl.netlify.app"
}));

// Download API
app.post("/api/download", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ status: "error", message: "URL required" });
  }

  const command = `yt-dlp -f best -g "${url}"`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ status: "error", message: "Download failed" });
    }

    const videoUrl = stdout.trim();

    res.json({
      status: "success",
      source: "yt-dlp",
      video: videoUrl
    });
  });
});

// Port (IMPORTANT for cloud deploy)
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port", PORT);
});
