import Client from "../Models/Client.js"
import ClientBooking from "../Models/ClientBooking.js"
import { sendBookingConfirmationMail } from "../utils/mailer.js"

export const createClientBooking = async (req, res) => {
  try {
    if (!req.user || !req.user._id || req.user.role !== "client") {
      return res.status(401).json({
        success: false,
        message: "Only logged in clients can book a slot",
      })
    }

    const { bookingMonthNumber, bookingMonthLabel, bookingDate, bookingYear } =
      req.body

    if (!bookingMonthNumber || !bookingMonthLabel || !bookingDate || !bookingYear) {
      return res.status(400).json({
        success: false,
        message: "Booking month and date are required",
      })
    }

    const client = await Client.findById(req.user._id)

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      })
    }

    const monthNumber = Number(bookingMonthNumber)
    const dayNumber = Number(bookingDate)
    const yearNumber = Number(bookingYear)

    if (
      Number.isNaN(monthNumber) ||
      Number.isNaN(dayNumber) ||
      Number.isNaN(yearNumber)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking date",
      })
    }

    const properBookingDate = new Date(
      Date.UTC(yearNumber, monthNumber - 1, dayNumber)
    )

    const booking = await ClientBooking.create({
      client: client._id,
      name: client.name,
      email: client.email,
      phone: client.phone,
      bookingMonthNumber: monthNumber,
      bookingMonthLabel,
      bookingDay: dayNumber,
      bookingDate: properBookingDate,
      bookingYear: yearNumber,
      status: "Confirmed",
    })

    let emailSent = true

    try {
      await sendBookingConfirmationMail({
        to: client.email,
        name: client.name,
        bookingDay: dayNumber,
        bookingMonthLabel,
        bookingYear: yearNumber,
      })
    } catch (mailError) {
      emailSent = false
      console.log("Booking saved but email failed:", mailError.message)
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? "Booking saved and email sent successfully"
        : "Booking saved successfully, but email sending failed",
      emailSent,
      data: booking,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save booking",
      error: error.message,
    })
  }
}