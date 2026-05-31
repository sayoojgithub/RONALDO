import express from "express"
import { extractUserFromToken } from "../middleware/authMiddleware.js"
import { getMe } from "../Controllers/getMeController.js"

const router = express.Router()

router.get("/", extractUserFromToken, getMe)

export default router