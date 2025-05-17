import { sendEmail } from "../utils/sendEmail.js";
import { handleResponse } from "../utils/handleResponse.js";

export const sendContactUsEmail = async (req, res) => {
  const { firstName, lastName, email, message, contact } = req.body;

  try {
    if (!firstName || !lastName || !email || !message || !contact) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const subject = `Contact Us Form Submission from ${firstName} ${lastName}`;
    const text = `Name: ${firstName} ${lastName}\nContact: ${contact}\nEmail: ${email}\nMessage: ${message}`;

    await sendEmail( subject, text);
    return handleResponse(res, 200, true, "Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    return handleResponse(res, 500, false, "Failed to send email", {
      error: error.message,
    });
  }
};
