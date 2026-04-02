const express = require("express");
const cors = require("cors");
const contentRoutes = require("./routes/contentRoutes");

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json({ limit: "10mb" }));


app.use("/api/content", contentRoutes);


app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Content Manager API is running." });
});
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({
    success: false,
    message: "An unexpected error occurred.",
    errors: [err.message],
  });
});
app.listen(PORT, () => {
  console.log(`✅ Backend server running at http://localhost:${PORT}`);
});
