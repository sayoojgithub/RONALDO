// import nodemailer from "nodemailer"

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT || 465),
//   secure: String(process.env.SMTP_SECURE) === "true",
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// })

// export const sendBookingConfirmationMail = async ({
//   to,
//   name,
//   bookingDay,
//   bookingMonthLabel,
//   bookingYear,
// }) => {
//   const fromName = process.env.MAIL_FROM_NAME || "Trippens Holidays"
//   const fromAddress = process.env.MAIL_FROM_ADDRESS || process.env.SMTP_USER
//   const readableDate = `${bookingDay} ${bookingMonthLabel} ${bookingYear}`

//   return transporter.sendMail({
//     from: `"${fromName}" <${fromAddress}>`,
//     to,
//     subject: "Your Slot Booking Confirmed Successfully",
//     text: `Hi ${name},

// Your slot booking has been confirmed successfully.

// Booking Date: ${readableDate}

// Our team will contact you via email. Please check your email for further updates.

// Thank you,
// ${fromName}`,
//     html: `
//       <div style="margin:0;padding:0;background:#030305;font-family:Arial,sans-serif;color:#ffffff;">
//         <div style="max-width:620px;margin:0 auto;padding:28px;">
//           <div style="border:1px solid rgba(255,255,255,0.12);background:linear-gradient(145deg,#111c66,#081039 58%,#050816);border-radius:24px;padding:28px;box-shadow:0 28px 90px rgba(0,0,0,0.45);">
//             <div style="display:inline-block;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,0.10);font-size:12px;letter-spacing:2px;text-transform:uppercase;">
//               Booking Confirmed
//             </div>

//             <h1 style="margin:22px 0 10px;font-size:30px;line-height:1.1;">
//               Hi ${name},
//             </h1>

//             <p style="margin:0;color:rgba(255,255,255,0.72);font-size:16px;line-height:1.7;">
//               Your slot booking has been confirmed successfully.
//             </p>

//             <div style="margin:22px 0;padding:18px;border-radius:18px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.12);">
//               <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.8px;color:rgba(255,255,255,0.50);">
//                 Booking Date
//               </div>
//               <div style="margin-top:6px;font-size:26px;font-weight:800;color:#ffffff;">
//                 ${readableDate}
//               </div>
//             </div>

//             <p style="margin:0;color:rgba(255,255,255,0.70);font-size:15px;line-height:1.7;">
//               Our team will contact you via email. Please check your email for further updates.
//             </p>

//             <p style="margin:24px 0 0;color:rgba(255,255,255,0.45);font-size:13px;">
//               Thank you,<br/>${fromName}
//             </p>
//           </div>
//         </div>
//       </div>
//     `,
//   })
// }
import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: String(process.env.SMTP_SECURE) === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export const sendBookingConfirmationMail = async ({
  to,
  name,
  bookingDay,
  bookingMonthLabel,
  bookingYear,
}) => {
  const fromName = process.env.MAIL_FROM_NAME || "Trippens Holidays"
  const fromAddress = process.env.MAIL_FROM_ADDRESS || process.env.SMTP_USER
  const readableDate = `${bookingDay} ${bookingMonthLabel} ${bookingYear}`

  return transporter.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    to,
    subject: "Your Slot Booking Confirmed Successfully",
    text: `Hi ${name},

Your slot booking has been confirmed successfully.

Booking Date: ${readableDate}

Our team will contact you via email. Please check your email for further updates.

Thank you,
${fromName}`,
    html: `
      <div style="margin:0;padding:0;background:#030305;font-family:Arial,sans-serif;color:#ffffff;">
        <div style="max-width:620px;margin:0 auto;padding:28px;">
          <div style="border:1px solid rgba(255,255,255,0.12);background:linear-gradient(145deg,#111c66,#081039 58%,#050816);border-radius:24px;padding:28px;box-shadow:0 28px 90px rgba(0,0,0,0.45);">
            <div style="display:inline-block;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,0.10);font-size:12px;letter-spacing:2px;text-transform:uppercase;">
              Booking Confirmed
            </div>

            <h1 style="margin:22px 0 10px;font-size:30px;line-height:1.1;">
              Hi ${name},
            </h1>

            <p style="margin:0;color:rgba(255,255,255,0.72);font-size:16px;line-height:1.7;">
              Your slot booking has been confirmed successfully.
            </p>

            <div style="margin:22px 0;padding:18px;border-radius:18px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.12);">
              <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.8px;color:rgba(255,255,255,0.50);">
                Booking Date
              </div>
              <div style="margin-top:6px;font-size:26px;font-weight:800;color:#ffffff;">
                ${readableDate}
              </div>
            </div>

            <p style="margin:0;color:rgba(255,255,255,0.70);font-size:15px;line-height:1.7;">
              Our team will contact you via email. Please check your email for further updates.
            </p>

            <p style="margin:24px 0 0;color:rgba(255,255,255,0.45);font-size:13px;">
              Thank you,<br/>${fromName}
            </p>
          </div>
        </div>
      </div>
    `,
  })
}

export const sendInquiryActionMail = async ({ type, lead, booking = null }) => {
  const fromName = process.env.MAIL_FROM_NAME || "Trippens Holidays"
  const fromAddress = process.env.MAIL_FROM_ADDRESS || process.env.SMTP_USER
  const clientEmail = lead.contactEmail

  const titleMap = {
    submit: "Your Enquiry Has Been Submitted",
    whatsapp: "Your WhatsApp Enquiry Has Been Saved",
    booking: "Your Slot Booking Enquiry Has Been Submitted",
  }

  const badgeMap = {
    submit: "Enquiry Submitted",
    whatsapp: "WhatsApp Enquiry",
    booking: "Slot Booking Enquiry",
  }

  const subjectMap = {
    submit: "Your Enquiry Has Been Submitted Successfully",
    whatsapp: "Your WhatsApp Enquiry Has Been Saved Successfully",
    booking: "Your Slot Booking Enquiry Has Been Submitted Successfully",
  }

  const descriptionMap = {
    submit:
      "Thank you for submitting your enquiry. Our team will review your details and contact you shortly.",
    whatsapp:
      "Thank you for sharing your details. You can continue the conversation with our team on WhatsApp.",
    booking:
      "Thank you for submitting your slot booking enquiry. Our team will verify your selected slot and contact you shortly.",
  }

  const readableDate = booking
    ? `${booking.bookingDay} ${booking.bookingMonthLabel} ${booking.bookingYear}`
    : ""

  const arrayText = (arr) => (arr?.length ? arr.join(", ") : "N/A")

  return transporter.sendMail({
    from: `"${fromName}" <${fromAddress}>`,

    // only client mail
    to: clientEmail,

    subject: subjectMap[type] || "Your Enquiry Has Been Submitted",
    text: `Hi ${lead.contactName},

${descriptionMap[type] || "Thank you for submitting your enquiry."}

Brand Name: ${lead.brandName}
Business Type: ${lead.businessType}
Target Audience Type: ${lead.targetAudienceType}
Audience Groups: ${arrayText(lead.audienceGroups)}
Goals: ${arrayText(lead.goals)}
Brand Stage: ${lead.brandStage || "N/A"}
Budget Range: ${lead.budgetRange || "N/A"}
Preferred Activities: ${arrayText(lead.preferredActivities)}
Preferred Destinations: ${arrayText(lead.preferredDestinations)}
${booking ? `Selected Slot: ${readableDate}` : ""}

Thank you,
${fromName}`,
    html: `
      <div style="margin:0;padding:0;background:#030305;font-family:Arial,sans-serif;color:#ffffff;">
        <div style="max-width:720px;margin:0 auto;padding:28px;">
          <div style="border:1px solid rgba(255,255,255,0.12);background:linear-gradient(145deg,#111c66,#081039 58%,#050816);border-radius:24px;padding:28px;box-shadow:0 28px 90px rgba(0,0,0,0.45);">
            <div style="display:inline-block;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,0.10);font-size:12px;letter-spacing:2px;text-transform:uppercase;">
              ${badgeMap[type] || "Enquiry Submitted"}
            </div>

            <h1 style="margin:22px 0 10px;font-size:30px;line-height:1.1;">
              Hi ${lead.contactName},
            </h1>

            <p style="margin:0;color:rgba(255,255,255,0.72);font-size:16px;line-height:1.7;">
              ${descriptionMap[type] || "Thank you for submitting your enquiry."}
            </p>

            ${
              booking
                ? `
                  <div style="margin:22px 0;padding:18px;border-radius:18px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.12);">
                    <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.8px;color:rgba(255,255,255,0.50);">
                      Selected Slot
                    </div>
                    <div style="margin-top:6px;font-size:26px;font-weight:800;color:#ffffff;">
                      ${readableDate}
                    </div>
                  </div>
                `
                : ""
            }

            <div style="margin:22px 0;padding:18px;border-radius:18px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.12);">
              <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.8px;color:rgba(255,255,255,0.50);">
                Your Submitted Details
              </div>

              <div style="margin-top:12px;color:rgba(255,255,255,0.78);line-height:1.8;font-size:15px;">
                <strong>Brand Name:</strong> ${lead.brandName}<br/>
                <strong>Business Type:</strong> ${lead.businessType}<br/>
                <strong>Target Audience:</strong> ${lead.targetAudienceType}<br/>
                <strong>Audience Groups:</strong> ${arrayText(lead.audienceGroups)}<br/>
                <strong>Goals:</strong> ${arrayText(lead.goals)}<br/>
                <strong>Brand Stage:</strong> ${lead.brandStage || "N/A"}<br/>
                <strong>Budget Range:</strong> ${lead.budgetRange || "N/A"}<br/>
                <strong>Preferred Activities:</strong> ${arrayText(lead.preferredActivities)}<br/>
                <strong>Preferred Destinations:</strong> ${arrayText(lead.preferredDestinations)}
              </div>
            </div>

            <p style="margin:0;color:rgba(255,255,255,0.70);font-size:15px;line-height:1.7;">
              Our team will contact you soon with the next steps.
            </p>

            <p style="margin:24px 0 0;color:rgba(255,255,255,0.45);font-size:13px;">
              Thank you,<br/>${fromName}
            </p>
          </div>
        </div>
      </div>
    `,
  })
}

export const sendClientOtpMail = async ({ to, name, otp }) => {
  const fromName = process.env.MAIL_FROM_NAME || "Trippens Holidays"
  const fromAddress = process.env.MAIL_FROM_ADDRESS || process.env.SMTP_USER
  const cleanTo = String(to || "").trim().toLowerCase()

  if (!cleanTo) {
    throw new Error("OTP recipient email is missing")
  }

  console.log("sendClientOtpMail called")
  console.log("OTP mail to:", cleanTo)
  console.log("OTP mail from:", fromAddress)

  return transporter.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    to: cleanTo,
    subject: "Verify Your Trippens Account",
    text: `Hi ${name},

Your OTP for account verification is: ${otp}

Please enter this OTP to activate your account.

Thank you,
${fromName}`,
    html: `
      <div style="margin:0;padding:0;background:#030305;font-family:Arial,sans-serif;color:#ffffff;">
        <div style="max-width:620px;margin:0 auto;padding:28px;">
          <div style="border:1px solid rgba(255,255,255,0.12);background:linear-gradient(145deg,#111c66,#081039 58%,#050816);border-radius:24px;padding:28px;box-shadow:0 28px 90px rgba(0,0,0,0.45);">
            <div style="display:inline-block;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,0.10);font-size:12px;letter-spacing:2px;text-transform:uppercase;">
              Account Verification
            </div>

            <h1 style="margin:22px 0 10px;font-size:30px;line-height:1.1;">
              Hi ${name},
            </h1>

            <p style="margin:0;color:rgba(255,255,255,0.72);font-size:16px;line-height:1.7;">
              Use the OTP below to verify and activate your account.
            </p>

            <div style="margin:22px 0;padding:18px;border-radius:18px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.12);text-align:center;">
              <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.8px;color:rgba(255,255,255,0.50);">
                Your OTP
              </div>
              <div style="margin-top:8px;font-size:34px;font-weight:900;letter-spacing:8px;color:#ffffff;">
                ${otp}
              </div>
            </div>

            <p style="margin:0;color:rgba(255,255,255,0.70);font-size:15px;line-height:1.7;">
              Please enter this OTP on the signup page to complete your account activation.
            </p>

            <p style="margin:24px 0 0;color:rgba(255,255,255,0.45);font-size:13px;">
              Thank you,<br/>${fromName}
            </p>
          </div>
        </div>
      </div>
    `,
  })
}