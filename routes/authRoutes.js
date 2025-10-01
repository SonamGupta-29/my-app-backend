import express from 'express';
import AuthController  from '../controllers/authController.js';
import AuthMiddleware from '../middleware/authMiddleware.js';

// basically creates a mini Express app for authentication, which you can plug into the bigger app.
const AuthRoutes = express.Router();

AuthRoutes.post("/register", AuthController.register);
AuthRoutes.post("/login", AuthController.login);
// check who is logged in based on token.
AuthRoutes.get("/profile", AuthMiddleware, (req, res) => {
    res.json(req.user);
});

export default AuthRoutes;
