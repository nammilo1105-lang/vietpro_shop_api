const nodemailer = require("nodemailer");
const config = require("config");
const ejs = require("ejs");
// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const transporter = nodemailer.createTransport({
  host: config.get("mail.mailHost"),
  port: config.get("mail.mailPort"),
  secure: config.get("mail.mailSecure"), // Use true for port 465, false for port 587
  auth: {
    user: config.get("mail.mailUser"),
    pass: config.get("mail.mailPass"),
  },
});

// Send an email using async/await
module.exports = async (template, payload) => {
  const html = await ejs.renderFile(template, { payload });
  const info = await transporter.sendMail({
    from: config.get("mail.mailFrom"),
    to: payload.email,
    subject: payload.subject,
    html, // HTML version of the message
  });
};
// subject: "Hello ✔",
// text: "Hello world?", // Plain-text version of the message
//   console.log("Message sent:", info.messageId);
