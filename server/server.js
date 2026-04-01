import "dotenv/config"
import express from "express"
import morgan from "morgan"
import cors from "cors"
import studentRouter from "../router/student.js"

const app = express()
const PORT = Number(process.env.PORT) || 3123
const isProd = process.env.NODE_ENV === "production"

// Middleware (order matters: parse body before route handlers)
app.use(cors())
app.use(morgan(isProd ? "combined" : "dev"))
app.use(express.json())

// Health / root API check
app.get("/api", (_req, res) => {
  res.json({ ok: true, message: "LITA API" })
})

// Feature routes — keep a stable prefix so clients and docs stay clear
app.use("/api/students", studentRouter)

// 404 for unknown routes (must come after all routes)
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" })
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
