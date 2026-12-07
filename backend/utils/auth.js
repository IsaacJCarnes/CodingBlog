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
