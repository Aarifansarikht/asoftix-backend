import nodemailer from "nodemailer";
import config from "../config.js";

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: config.email.EMAIL_USER,
    pass: config.email.EMAIL_PASS,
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
