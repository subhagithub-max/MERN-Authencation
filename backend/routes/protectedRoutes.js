import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, (req, res) => {
    res.json({
        message: 'This is protected data from the backend',
        user: req.user
    });
});

export default router;
