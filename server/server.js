import express from "express";
import cors from "cors";
import "dotenv/config";

// App config
const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(express.json());
app.use(cors());

// API endpoint
app.get("/", (req, res) => {
    res.send("API Working");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});