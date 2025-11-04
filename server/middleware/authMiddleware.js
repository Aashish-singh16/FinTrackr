import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    // 1. Get the token from the request header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (token == null) {
        return res.sendStatus(401); // Unauthorized if no token
    }

    // 2. Verify the token
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.sendStatus(403); // Forbidden if token is not valid
        }
        
        // 3. If valid, attach the user to the request and continue
        req.user = user;
        next(); // Move on to the next function in the chain
    });
};

export default authMiddleware;