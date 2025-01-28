import nodemailer from "nodemailer";
import { conf } from "../conf/conf";

interface IOptions {
  email: string;
  subject: string;
  message: string;
  // html: string;
}

const sendMail = async (options: IOptions) => {
  const transporter = nodemailer.createTransport({
    // host: process.env.EMAIL_HOST,
    port: conf.emailPort,
    // auth: {
    //   user: process.env.EMAIL_USER,
    //   pass: process.env.EMAIL_PASS,
    // },
  } as nodemailer.TransportOptions);

  const mailOptions = {
    from: "Prasna <info@prasna.com>",
    to: options.email,
    subject: options.subject,
    text: options.message,
    // html: options.html,
  };

  await transporter.sendMail(mailOptions);
};

export default sendMail;
