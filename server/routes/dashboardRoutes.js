import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// This is the protected route. 
// authMiddleware will run before the (req, res) function.
router.get('/data', authMiddleware, (req, res) => {
    // Because of the middleware, we now have access to req.user
    res.json({ 
        message: `Welcome User ID: ${req.user.user.id}! This is protected data.` 
    });
});

export default router;