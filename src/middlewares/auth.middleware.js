import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// export const verifyAccessToken = (req, res, next) => {
//     const token = req.headers['authorization']?.split(' ')[1];
    
//     if (!token) {return res.status(401).json({ message: 'Access token is required' });}

//     try {
//         const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
//         req.user = decoded; // Attach user info to request object
//         next();
//     } catch (error) {
//         return res.status(403).json({ message: 'Invalid access token' });
//     }
// }

export const verifyAccessToken = (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access token is required' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Access token is required' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        req.user = decoded; // Attach user info to request object
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token expired' }); // <-- Phân biệt rõ
        }
        return res.status(403).json({ message: 'Invalid access token' });
    }
}