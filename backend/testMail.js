// testMail.js
import { transporter } from "./emailConfig.js";
import dotenv from "dotenv";
dotenv.config();

async function testEmail() {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: "Test Email",
      text: "If you received this, email config works!"
    });
    console.log("Email sent successfully!");
  } catch (err) {
    console.log("Email sending failed:", err);
  }
}

testEmail();
