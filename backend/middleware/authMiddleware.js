    import jwt from "jsonwebtoken";
    import User from "../models/User.js";

    const authMiddleware = async (req, res, next) => {
    const token = req.cookies.accessToken; // Get token from cookie

    if (!token) return res.status(401).json({ message: "No token provided" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select("-password");
        next();
    } catch (error) {
        return res.status(403).json({ message: "Token expired or invalid" });
    }
    };

    export default authMiddleware;
