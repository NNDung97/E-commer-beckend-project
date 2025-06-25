import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from '../models/user.model.js';

dotenv.config();

const generateAccessToken = (user) => {
    return jwt.sign({ id: user.id, username: user.username, useremail: user.useremail, userrole: user.userrole }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
}

const generateRefreshToken = (user) => {
    return jwt.sign({ id: user.id, username: user.username, useremail: user.useremail, userrole: user.userrole }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
}

export const login = async (req, res) => {
    const { username, userpassword } = req.body;

    try {
        const user = await User.findOne({ where: { username } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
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
                userrole: user.userrole
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
}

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
            useremail: user.useremail,
            userrole: user.userrole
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
        if (existingUsername) {
            return res.status(400).json({ message: 'Username already exists' });
        }
        const existingUseremail = await User.findOne({ where: { useremail } });
        if (existingUseremail) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        const hashedPassword = await bcrypt.hash(userpassword, 10);
        const newUser = await User.create({
            username,
            useremail,
            userpassword: hashedPassword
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