// import Client from "../Models/Client.js"
// import generateToken from "../utils/generateToken.js"

// const cookieOptions = {
//   httpOnly: true,
//   secure: false,
//   sameSite: "lax",
//   maxAge: 7 * 24 * 60 * 60 * 1000,
// }

// const normalizePhone = (phone = "") => {
//   return String(phone).replace(/\D/g, "").trim()
// }

// export const signupClient = async (req, res) => {
//   try {
//     const { name, email, phone } = req.body

//     const cleanName = name?.trim()
//     const cleanEmail = email?.trim().toLowerCase()
//     const cleanPhone = normalizePhone(phone)

//     if (!cleanName || !cleanEmail || !cleanPhone) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, email and phone number are required",
//       })
//     }

//     const existingClient = await Client.findOne({
//       $or: [{ email: cleanEmail }, { phone: cleanPhone }],
//     })

//     if (existingClient) {
//       return res.status(400).json({
//         success: false,
//         message: "Client already exists with this email or phone number",
//       })
//     }

//     const client = await Client.create({
//       name: cleanName,
//       email: cleanEmail,
//       phone: cleanPhone,
//       role: "client",
//     })

//     const token = generateToken(client._id, client.role)
//     res.cookie("token", token, cookieOptions)

//     return res.status(201).json({
//       success: true,
//       message: "Signup successful",
//       data: {
//         _id: client._id,
//         name: client.name,
//         email: client.email,
//         phone: client.phone,
//         role: client.role,
//       },
//     })
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Signup failed",
//       error: error.message,
//     })
//   }
// }

// export const loginClient = async (req, res) => {
//   try {
//     const { emailOrPhone } = req.body

//     const value = emailOrPhone?.trim()
//     const cleanPhone = normalizePhone(value)

//     if (!value) {
//       return res.status(400).json({
//         success: false,
//         message: "Email or phone number is required",
//       })
//     }

//     const client = await Client.findOne({
//       $or: [
//         { email: value.toLowerCase() },
//         { phone: cleanPhone },
//       ],
//     })

//     if (!client) {
//       return res.status(404).json({
//         success: false,
//         message: "Client not found. Please sign up first",
//       })
//     }

//     if (client.role !== "client") {
//       return res.status(403).json({
//         success: false,
//         message: "Only clients can login here",
//       })
//     }

//     const token = generateToken(client._id, client.role)
//     res.cookie("token", token, cookieOptions)

//     return res.status(200).json({
//       success: true,
//       message: "Login successful",
//       data: {
//         _id: client._id,
//         name: client.name,
//         email: client.email,
//         phone: client.phone,
//         role: client.role,
//       },
//     })
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Login failed",
//       error: error.message,
//     })
//   }
// }

// export const logoutClient = async (req, res) => {
//   try {
//     res.cookie("token", "", {
//       httpOnly: true,
//       sameSite: "lax",
//       expires: new Date(0),
//     })

//     return res.status(200).json({
//       success: true,
//       message: "Logout successful",
//     })
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Logout failed",
//       error: error.message,
//     })
//   }
// }


import Client from "../Models/Client.js"
import generateToken from "../utils/generateToken.js"
import { sendClientOtpMail } from "../utils/mailer.js"

const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

const normalizePhone = (phone = "") => {
  return String(phone).replace(/\D/g, "").trim()
}

const generateOtp = () => {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export const signupClient = async (req, res) => {
  try {
    const { name, email, phone } = req.body

    const cleanName = name?.trim()
    const cleanEmail = email?.trim().toLowerCase()
    const cleanPhone = normalizePhone(phone)

    if (!cleanName || !cleanEmail || !cleanPhone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone number are required",
      })
    }

    const existingClient = await Client.findOne({
      $or: [{ email: cleanEmail }, { phone: cleanPhone }],
    })

    if (existingClient) {
      if (!existingClient.isActive && !existingClient.isBlocked) {
        const otp = generateOtp()

        existingClient.name = cleanName
        existingClient.email = cleanEmail
        existingClient.phone = cleanPhone
        existingClient.otp = otp
        await existingClient.save()

        try {
          await sendClientOtpMail({
            to: existingClient.email,
            name: existingClient.name,
            otp,
          })
        } catch (mailError) {
          console.log("OTP mail failed:", mailError.message)
        }

        return res.status(200).json({
          success: true,
          requiresOtp: true,
          message: "OTP sent to your email. Please verify your account.",
          data: {
            _id: existingClient._id,
            name: existingClient.name,
            email: existingClient.email,
            phone: existingClient.phone,
            role: existingClient.role,
            isActive: existingClient.isActive,
            isBlocked: existingClient.isBlocked,
          },
        })
      }

      return res.status(400).json({
        success: false,
        message: "Client already exists with this email or phone number",
      })
    }

    const otp = generateOtp()

    const client = await Client.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      role: "client",
      otp,
      isActive: false,
      isBlocked: false,
    })

    try {
      await sendClientOtpMail({
        to: client.email,
        name: client.name,
        otp,
      })
    } catch (mailError) {
      console.log("OTP mail failed full error:", mailError)
    }

    return res.status(201).json({
      success: true,
      requiresOtp: true,
      message: "OTP sent to your email. Please verify your account.",
      data: {
        _id: client._id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        role: client.role,
        isActive: client.isActive,
        isBlocked: client.isBlocked,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Signup failed",
      error: error.message,
    })
  }
}

export const verifyClientOtp = async (req, res) => {
  try {
    const { email, otp } = req.body

    const cleanEmail = email?.trim().toLowerCase()
    const cleanOtp = otp?.trim()

    if (!cleanEmail || !cleanOtp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      })
    }

    const client = await Client.findOne({ email: cleanEmail })

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      })
    }

    if (client.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account is blocked. Please contact support.",
      })
    }

    if (client.isActive) {
      const token = generateToken(client._id, client.role)
      res.cookie("token", token, cookieOptions)

      return res.status(200).json({
        success: true,
        message: "Account already verified",
        data: {
          _id: client._id,
          name: client.name,
          email: client.email,
          phone: client.phone,
          role: client.role,
          isActive: client.isActive,
          isBlocked: client.isBlocked,
        },
      })
    }

    if (String(client.otp) !== String(cleanOtp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      })
    }

    client.isActive = true
    client.otp = ""
    await client.save()

    const token = generateToken(client._id, client.role)
    res.cookie("token", token, cookieOptions)

    return res.status(200).json({
      success: true,
      message: "Account verified successfully",
      data: {
        _id: client._id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        role: client.role,
        isActive: client.isActive,
        isBlocked: client.isBlocked,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "OTP verification failed",
      error: error.message,
    })
  }
}

export const loginClient = async (req, res) => {
  try {
    const { emailOrPhone } = req.body

    const value = emailOrPhone?.trim()
    const cleanPhone = normalizePhone(value)

    if (!value) {
      return res.status(400).json({
        success: false,
        message: "Email or phone number is required",
      })
    }

    const client = await Client.findOne({
      $or: [{ email: value.toLowerCase() }, { phone: cleanPhone }],
    })

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found. Please sign up first",
      })
    }

    if (client.role !== "client") {
      return res.status(403).json({
        success: false,
        message: "Only clients can login here",
      })
    }

    if (client.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account is blocked. Please contact support.",
      })
    }

    if (!client.isActive) {
      return res.status(403).json({
        success: false,
        message: "Please verify your account using OTP before login",
        requiresOtp: true,
        data: {
          email: client.email,
        },
      })
    }

    const token = generateToken(client._id, client.role)
    res.cookie("token", token, cookieOptions)

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        _id: client._id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        role: client.role,
        isActive: client.isActive,
        isBlocked: client.isBlocked,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    })
  }
}

export const logoutClient = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      sameSite: "lax",
      expires: new Date(0),
    })

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
      error: error.message,
    })
  }
}