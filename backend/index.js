import "dotenv/config"
import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import mongoose from "mongoose"
//import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

import adminRoute from "./Routes/adminRoute.js"
import getMeRoute from "./Routes/getMeRoute.js"
import publicRoute from "./Routes/publicRoute.js"



//For ESM __dirname
const __filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(__filename); // Fixed: removed asterisks


//dotenv.config()

const app = express()
const port = process.env.PORT || 8080

const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
}
// const corsOptions = { origin: "http://192.168.1.2:5173", credentials: true };

app.use(express.json())
app.use(cookieParser())
app.use(cors(corsOptions))

// app.get("/", (req, res) => {
//   res.send("API IS WORKING PERFECTLY")
// })

app.use("/api/v1/admin", adminRoute)
app.use("/api/v1/getMe", getMeRoute)
app.use("/api/v1/public", publicRoute)

mongoose.set("strictQuery", false)

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("MONGODB DATABASE IS CONNECTED")
  } catch (error) {
    console.log("MONGODB DATABASE CONNECTION FAILED")
    console.error(error)
  }
}


if (process.env.NODE_ENV === 'production') {
    const parentDir = path.join(_dirname, '..'); // project root (../)
    const distPath = path.join(parentDir, 'frontend', 'dist');
    app.use(express.static(distPath));
    
    // Fixed: Use wildcard (*) instead of regex pattern for Express 5.x
    // app.get('*', (req, res) => {
    //     res.sendFile(path.join(distPath, 'index.html'));
    // });
} else {
    app.get('/', (req, res) => res.send('Server is Ready'));
}

app.listen(port, async () => {
  await connectDB()
  console.log("SERVER IS RUNNING ON PORT " + port)
})

// app.listen(port,'0.0.0.0', async () => {
//   await connectDB()
//   console.log("SERVER IS RUNNING ON PORT " + port)
// })