import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import csv from "csv-parser";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

/* ========================
   DATABASE ROUTES
======================== */
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/chat", chatRoutes);

/* ========================
   CSV PREDICTION SETUP
======================== */
const CSV_PATH = path.join(process.cwd(), "data", "eamcet_cutoff_data.csv");
let rows = [];

// Load CSV
function loadCsv() {
  rows = [];

  return new Promise((resolve, reject) => {
    if (!fs.existsSync(CSV_PATH)) {
      console.log("❌ CSV not found at:", CSV_PATH);
      return resolve(rows);
    }

    fs.createReadStream(CSV_PATH)
      .pipe(csv())
      .on("data", (data) => {
        rows.push({
          College_Name: data["College_Name"] || "",
          Branch_Name: data["Branch_Name"] || "",
          Closing_Rank: Number(data["Closing_Rank"] || 0),
          Category: String(data["Category"] || "").toUpperCase(),
          Gender: String(data["Gender"] || "").toUpperCase(),
          Year: Number(data["Year"] || 0),
        });
      })
      .on("end", () => {
        console.log("ROWS LOADED:", rows.length);
        //console.log("SAMPLE ROW:", rows[0]);
        resolve(rows);
      })
      .on("error", (err) => reject(err));
  });
}

/* ========================
   PREDICT ROUTE (MERGED)
======================== */
app.post("/api/predict", (req, res) => {
  const { rank, category, gender, year, top_n } = req.body;

  if (!rank || !category || !gender || !year) {
    return res
      .status(400)
      .send("Missing required fields: rank, category, gender, year");
  }

  const cat = String(category).toUpperCase();
  const gen = String(gender).toUpperCase();
  const yr = Number(year);
  const topN = Number(top_n) || 5;

  const filtered = rows.filter(
    (r) => r.Category === cat && r.Gender === gen 
  );

  const eligible = filtered.filter(
    (r) => r.Closing_Rank >= Number(rank)
  );

  eligible.sort((a, b) => a.Closing_Rank - b.Closing_Rank);

  const result = eligible.slice(0, topN).map((r) => ({
    college: r.College_Name,
    branch: r.Branch_Name,
    closing_rank: r.Closing_Rank,
  }));

  res.json(result);
});

/* ========================
   START SERVER
======================== */
const PORT = process.env.PORT || 4000;

loadCsv()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("Failed to load CSV", err);
    process.exit(1);
  });