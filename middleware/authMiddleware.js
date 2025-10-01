import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.js"; // Import User model

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

const AuthMiddleware = async (req, res, next) => {
  // Get token from headers
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1]; // Extract token

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Fetch full user from DB using ID in token
    const user = await User.findById(decoded.id).select("-password"); // Exclude password
    if (!user) return res.status(404).json({ message: "User not found" });

    // Attach full user object to request
    req.user = user;

    // Move to next middleware/route
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

export default AuthMiddleware;
