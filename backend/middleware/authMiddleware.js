import jwt from "jsonwebtoken"

export const extractUserFromToken = async (req, res, next) => {
  try {
    const token = req.cookies.token

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token found",
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = {
      _id: decoded._id,
      role: decoded.role,
    }

    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message,
    })
  }
}