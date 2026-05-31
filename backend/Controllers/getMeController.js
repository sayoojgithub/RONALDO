// import Admin from "../Models/Admin.js"

// export const getMe = async (req, res) => {
//   try {
//     if (!req.user || !req.user._id || !req.user.role) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized user",
//       })
//     }

//     const { _id, role } = req.user
//     let user = null

//     if (role === "admin") {
//       user = await Admin.findById(_id)
//     }

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       })
//     }

//     if (user.role !== role) {
//       return res.status(403).json({
//         success: false,
//         message: "Role mismatch",
//       })
//     }

//     return res.status(200).json({
//       success: true,
//       message: "User fetched successfully",
//       data: {
//         _id: user._id,
//         role: user.role,
//       },
//     })
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch user",
//       error: error.message,
//     })
//   }
// }

import Admin from "../Models/Admin.js"
import Client from "../Models/Client.js"

export const getMe = async (req, res) => {
  try {
    if (!req.user || !req.user._id || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      })
    }

    const { _id, role } = req.user
    let user = null

    if (role === "admin") {
      user = await Admin.findById(_id).select("-password")
    }

    if (role === "client") {
      user = await Client.findById(_id)
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      })
    }

    if (user.role !== role) {
      return res.status(403).json({
        success: false,
        message: "Role mismatch",
      })
    }

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: {
        _id: user._id,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        role: user.role,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch user",
      error: error.message,
    })
  }
}