import  nodemailer from 'nodemailer';
import {transporter} from '../config/nodemailer.js';

export const sendEmail = async (to, subject, text) => {
  try {
    const mailOptions = {
      from: `"Admin" <${process.env.SHOPNAME}>`, // Sender address
      to,
      subject,
      text
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};