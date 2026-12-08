import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

export function authMiddleware(req, res, next) {

    let token = req.headers.authorization;

    if (token) {
        token = token.split(" ").pop().trim()
    }

    if (!token) {
        return res.status(401).json({ message: "No token found!" });
    }

    try {
        const { data } = jwt.verify(token, secret, { maxAge: "2h" });
        req.user = data;
        next()
    } catch {
        return res.status(401).json({ message: "Invalid token!" });
    }
}


// Use after authMiddleware: only lets admins through
export function adminMiddleware(req, res, next) {
    if (!req.user?.isAdmin) {
        return res.status(403).json({ message: "Admin access required!" });
    }
    next();
}

// Checks the token and then that the user is an admin
export const requireAdmin = [authMiddleware, adminMiddleware];
