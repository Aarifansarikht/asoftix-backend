import nodemailer from "nodemailer";
import config from "../config.js";

const transporter = nodemailer.createTransport({
  host: "smtpout.secureserver.net", // GoDaddy SMTP host for cPanel email
  port: 465,                         // Secure SMTP port
  secure: true,                      // Use SSL
  auth: {
    user: config.email.EMAIL_USER,  // e.g., 'yourname@yourdomain.com'
    pass: config.email.EMAIL_PASS,  // Your email password
  },
});

export const sendEmail = async (subject, text) => {
  try {
    await transporter.sendMail({
      from: config.email.EMAIL_USER,
      to: config.email.EMAIL_USER,
      subject,
      text,
    });
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send email");
  }
};
