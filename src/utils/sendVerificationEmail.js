import jwt from 'jsonwebtoken';
import {transporter} from '../config/nodemailer.js';

export const sendVerificationEmail = async (user) => {
    const token = jwt.sign(
        { userId: user.id, email: user.useremail },
        process.env.JWT_EMAIL_SECRET,
        { expiresIn: process.env.JWT_EMAIL_EXPIRES_IN }
    );

    const verificationLink = `${process.env.SHOPURL}/api/auth/verify-email?token=${token}`;

    await transporter.sendMail({
        from: `"${process.env.SHOPNAME}" <no-reply@${process.env.SHOPNAME}>`,
        to: user.useremail,
        subject: 'Xác minh địa chỉ email',
        html: `
        <p>Chào ${user.username},</p>
        <p>Vui lòng click vào liên kết bên dưới để xác minh tài khoản của bạn:</p>
        <a href="${verificationLink}">Xác minh tài khoản</a>
        `,
    });
};
