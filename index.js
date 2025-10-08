// index.js
const express = require( "express");
const cors = require ("cors");
const dotenv = require ("dotenv");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Dummy route
app.get("/", (req, res) => {
  res.send("🚀 Backend server is running successfully!");
});

// Example API endpoint
app.get("/api/data", (req, res) => {
  res.json({
    message: "Hello from the backend!",
    time: new Date().toISOString()
  });
});

// Example POST endpoint
app.post("/api/submit", (req, res) => {
  const { name, email } = req.body;
  res.json({
    success: true,
    message: `Data received for ${name} (${email})`,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
