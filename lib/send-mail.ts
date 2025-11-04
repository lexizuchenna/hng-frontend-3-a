import nodemailer from "nodemailer";
import { MailOptions } from "nodemailer/lib/smtp-transport";

const sendmail = async (mailOptions: MailOptions) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.zoho.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
    tls: {
      rejectUnauthorized: process.env.NODE_ENV !== "development",
    },
  });

  const info = await transporter.sendMail(mailOptions);

  return info;
};

export default sendmail;
