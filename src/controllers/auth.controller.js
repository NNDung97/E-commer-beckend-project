import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from '../models/user.model.js';
import * as userService from '../services/user.service.js';
import { sendEmail } from '../utils/mailsender.js';
import { sendVerificationEmail } from '../utils/sendVerificationEmail.js';
import { console } from 'inspector';
import { Op } from 'sequelize';
import { OAuth2Client } from 'google-auth-library';
import { log } from 'console';

dotenv.config();

const generateAccessToken = (user) => {
    return jwt.sign({ id: user.id, username: user.username, useremail: user.useremail, userrole: user.userrole }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
}

const generateRefreshToken = (user) => {
    return jwt.sign({ id: user.id, username: user.username, useremail: user.useremail, userrole: user.userrole }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
}

export const login = async (req, res) => {
    const { usernameoremail, userpassword } = req.body;

    try {
        const user = await User.findOne({ where:
            {
                [Op.or]: [
                { username: usernameoremail },
                { useremail: usernameoremail },
                ]
            }
        });
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }
        const isPasswordValid = await bcrypt.compare(userpassword, user.userpassword);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);
        console.log('Access Token:', accessToken);
        console.log('Refresh Token:', refreshToken);
        // Save refresh token in the database or in-memory store
        user.refreshtoken = refreshToken; // Assuming you have a field for refresh token in your User model
        await user.save({ fields: ['refreshtoken'] });
        res.status(200).json({
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                username: user.username,
                useremail: user.useremail,
                phonenumber: user.phonenumber,
                address: user.address,
                birthday: user.birthday,
                gender: user.gender,
                userrole: user.userrole,
                displayname: user.displayname,
                avatar_url: user.avatar_url,
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
}

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req, res) => {
  const { idToken } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { email, name, sub } = payload;
    const hashedPassword = await bcrypt.hash('googleOAuth2ClientPassword', 10);

    let user = await User.findOne({ where: { useremail: email } });

    if (!user) {
      user = await User.create({
        username: name,
        useremail: email,
        displayname: name,
        userpassword: hashedPassword, // No password for OAuth users
        oauth_provider: 'google',
        oauth_id: sub,
        refreshToken: '',
        isVerified: true,
      });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshtoken = refreshToken;
    await user.save({ fields: ['refreshtoken'] });

    res.status(200).json({
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            username: user.username,
            displayname: name,
            useremail: user.useremail,
            phonenumber: user.phonenumber,
            address: user.address,
            birthday: user.birthday,
            gender: user.gender,
            userrole: user.userrole,
            displayname: user.displayname,
            avatar_url: user.avatar_url,
        } });
  } catch (error) {
    res.status(401).json({ message: 'Invalid Google token', error: error.message });
  }
};

export const facebookLogin = async (req, res) => {
  const { FBaccessToken } = req.body;
  try {
    // Gọi Facebook để lấy thông tin người dùng
    const response = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${FBaccessToken}`
    );

    if (!response.ok) {
      return res.status(401).json({ message: 'Token Facebook không hợp lệ' });
    }

    const { id, name, email } = await response.json();
    const hashedPassword = await bcrypt.hash('facebookOAuth2ClientPassword', 10);

    if (!email) {
      return res.status(400).json({ message: 'Không thể lấy email từ Facebook' });
    }

    let user = await User.findOne({ where: { useremail: email } });

    if (!user) {
      user = await User.create({
        username: name,
        displayname: name,
        useremail: email,
        userpassword: hashedPassword,
        oauth_provider: 'facebook',
        oauth_id: id,
        refreshtoken: '',
        isVerified: true,
      });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshtoken = refreshToken;
    await user.save({ fields: ['refreshtoken'] });

    res.status(200).json({
      message: 'Facebook login success',
      accessToken,
      refreshToken,
      user: {
            id: user.id,
            username: user.username,
            displayname: name,
            useremail: user.useremail,
            phonenumber: user.phonenumber,
            address: user.address,
            birthday: user.birthday,
            gender: user.gender,
            userrole: user.userrole,
            displayname: user.displayname,
            avatar_url: user.avatar_url,
        }
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi xử lý đăng nhập Facebook', error: error.message });
  }
};

export const refreshAccessToken = async (req, res) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(401).json({ message: 'Refresh token is required' });
    }

    try {
        const user = await User.findOne({ where: { refreshToken } });
        if (!user) {
            return res.status(403).json({ message: 'Invalid refresh token' });
        }
        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
            if (err) {
                return res.status(403).json({ message: 'Invalid refresh token' });
            }
            const newAccessToken = generateAccessToken(user);
            res.status(200).json({ accessToken: newAccessToken });
        });
    } catch (error) {
        res.status(500).json({ message: 'Error refreshing access token', error: error.message });
    }
}

export const logout = async (req, res) => {
    console.log('Logout request received', req.body);
    if (!req.body || !req.body.refreshToken) {
        return res.status(400).json({ message: 'Missing refreshToken in request body' });
    }
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(401).json({ message: 'Refresh token is required' });
    }

    try {
        const user = await User.findOne({ where: { refreshToken } });
        if (!user) {
            return res.status(403).json({ message: 'Invalid refresh token' });
        }
        user.refreshToken = null; // Clear the refresh token
        await user.save();
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error logging out', error: error.message });
    }
}

export const getProfile = async (req, res) => {
    const userId = req.user.id; // Assuming user info is attached to req.user by auth middleware

    try {
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({
            id: user.id,
            username: user.username,
            displayname: user.displayname,
            avatar_url: user.avatar_url,
            useremail: user.useremail,
            birthday: user.birthday,
            phonenumber: user.phonenumber,
            userrole: user.userrole,
            gender: user.gender,
            address: user.address
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching profile', error: error.message });
    }
}

export const updateProfile = async (req, res) => {
    const userId = req.user.id; // Assuming user info is attached to req.user by auth middleware
    const { username, useremail, userrole } = req.body;

    try {
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        user.username = username || user.username;
        user.useremail = useremail || user.useremail;
        user.userrole = userrole || user.userrole;
        await user.save();
        res.status(200).json({
            id: user.id,
            username: user.username,
            useremail: user.useremail,
            userrole: user.userrole
        });
    } catch (error) {
        res.status(500).json({ message: 'Error updating profile', error: error.message });
    }
}

export const Register = async (req, res) => {
    const { username, useremail, userpassword } = req.body;

    try {
        const existingUsername = await User.findOne({ where: { username } });
        if(username == "" || username == null || username == undefined){
            return res.status(400).json({ message: 'username is required' });
        }
        if(useremail == "" || useremail == null || useremail == undefined){
            return res.status(400).json({ message: 'email is required' });
        }
        if (existingUsername) {
            return res.status(400).json({ message: 'Username already exists' });
        }
        const existingUseremail = await User.findOne({ where: { useremail } });
        if (existingUseremail) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const displayname = username
        const hashedPassword = await bcrypt.hash(userpassword, 10);
        const newUser = await User.create({
            username,
            displayname,
            useremail,
            userpassword: hashedPassword,
            isVerified: false,
        });

        try{
            await sendVerificationEmail(newUser);
        }
        catch (emailError) {
            return res.status(500).json({ message: 'Error sending verification email', error: emailError.message });
        }

        res.status(201).json({
            id: newUser.id,
            username: newUser.username,
            useremail: newUser.useremail
        });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
}

export const StaffRegister = async (req, res) => {
    console.log("check staff info",req.body);
    
    const { username, displayname, useremail, userpassword, phonenumber, birthday, address, userrole, isactive } = req.body;

    try {
        const existingUsername = await User.findOne({ where: { username } });
        if(username == "" || username == null || username == undefined){
            return res.status(400).json({ message: 'username is required' });
        }
        if(useremail == "" || useremail == null || useremail == undefined){
            return res.status(400).json({ message: 'useremail is required' });
        }
        if (existingUsername) {
            return res.status(400).json({ message: 'Username already exists' });
        }
        const existingUseremail = await User.findOne({ where: { useremail } });
        if (existingUseremail) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(userpassword, 10);
        const birthdayValue = birthday && birthday !== "Invalid date" ? birthday : null;
        const newUser = await User.create({
            username,
            displayname,
            useremail,
            userpassword: hashedPassword,
            phonenumber,
            birthday: birthdayValue,
            address,
            userrole: userrole,
            isVerified: true,
            isactive,
        });

        res.status(201).json({
            id: newUser.id,
            username: newUser.username,
            useremail: newUser.useremail
        });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
}

export const verifyEmail = async (req, res) => {
    const { token } = req.query;

    if (!token) {
        return res.status(400).json({ message: 'Invalid token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_EMAIL_SECRET);
        const user = await userService.getUserById(decoded.userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.isVerified = true;
        await user.save();
        const accessToken = jwt.sign(
        {
            id: user.id,
            email: user.useremail,
            username: user.username,
            role: user.userrole
        },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '1h' }
        );
        const redirectURL = `${process.env.FRONTEND_URL}/verify-success?token=${accessToken}`;
        res.redirect(redirectURL);
        // res.status(200).json({ message: 'Email verified successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error verifying email', error: error.message });
    }
}

export const verifyOTP = async (req, res) => {
    const { useremail, token } = req.body;

    if (!useremail || !token) {
        return res.status(400).json({ message: 'Email and OTP are required' });
    }

    try {
        const user = await User.findOne({ where: { useremail } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.OTP !== token || new Date() > user.OTPExpire) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Tạo resetToken JWT (chỉ có hiệu lực 15 phút)
        const resetToken = jwt.sign(
            { userId: user.id, purpose: "reset_password" },
            process.env.JWT_EMAIL_SECRET,
            { expiresIn: "15m" }
        );

        res.status(200).json({
            message: 'OTP verified successfully',
            resetToken,
            expiresIn: 900 // 15 phút (giây)
         });
    } catch (error) {
        res.status(500).json({ message: 'Error verifying OTP', error: error.message });
    }
}

export const forgotPassword = async (req, res) => {
    const { useremail } = req.body;

    try {
        // const user = await User.findOne({ where: { useremail } });
        const user = await userService.getUserByEmail(useremail);
        if (!user) {
        return res.status(404).json({ message: 'User not found' });
        }

        const OTP = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
        const OTPExpire = new Date(Date.now() + 1.5 * 60 * 1000); // 90s

        user.OTP = OTP;
        user.OTPExpire = OTPExpire;
        await user.save({ fields: ['OTP', 'OTPExpire'] });

        try {
        await sendEmail(
            useremail,
            'Xác nhận OTP đặt lại mật khẩu',
            `Mã OTP của bạn là: ${OTP}. Hiệu lực trong 5 phút.`
        );
        } catch (emailError) {
        return res.status(500).json({ message: 'Error sending OTP email', error: emailError.message });
        }

        res.status(200).json({ message: 'OTP sent to your email' });
    } catch (error) {
        res.status(500).json({ message: 'Error sending OTP', error: error.message });
    }
}

export const resetPassword = async (req, res) => {
  const { resetToken, newPassword } = req.body;

  try {
    const payload = jwt.verify(resetToken, process.env.JWT_EMAIL_SECRET);

    if (payload.purpose !== "reset_password") {
      return res.status(400).json({ message: "Token không hợp lệ." });
    }

    const user = await User.findByPk(payload.userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại." });
    }

    // TODO: hash password trước khi lưu (dùng bcrypt)
    user.userpassword = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({ message: "Đặt lại mật khẩu thành công." });
  } catch (err) {
    return res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn." });
  }
}