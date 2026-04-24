import express from 'express';
import { registerUser, loginUser, refreshToken, logoutUser } from '../controllers/authController.js';
import passport from 'passport';
import { generateAccessToken, generateRefreshToken } from '../utils/generateToken.js';
import RefreshToken from '../models/RefreshToken.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/refresh', refreshToken);
router.post('/logout', logoutUser);

const socialCallback = async (req, res) => {
    try {
        if (!req.user) {
            return res.redirect('http://localhost:5173/login?error=auth_failed');
        }
        
        const accessToken = generateAccessToken(req.user._id);
        const refToken = generateRefreshToken(req.user._id);

        await RefreshToken.create({
            token: refToken,
            user: req.user._id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        });

        res.cookie('refreshToken', refToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.redirect(`http://localhost:5173/login?accessToken=${accessToken}`);
    } catch (err) {
        res.redirect('http://localhost:5173/login?error=server_error');
    }
};

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: 'http://localhost:5173/login' }), socialCallback);

router.get('/github', passport.authenticate('github', { scope: ['user:email'], session: false }));
router.get('/github/callback', passport.authenticate('github', { session: false, failureRedirect: 'http://localhost:5173/login' }), socialCallback);

export default router;
