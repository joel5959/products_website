import { verifyToken } from "@/lib/auth";

export default function handler(req, res) {

    // STEP 1: Read the httpOnly cookie
    const token = req.cookies?.token;

    // STEP 2: If no token → not authenticated
    if (!token) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    // STEP 3: Validate JWT token
    const payload = verifyToken(token);

    // STEP 4: Invalid or expired token
    if (!payload) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }

    // STEP 5: Token is valid and return user data
    return res.status(200).json({
        user: {
            id: payload.id,
            email: payload.email,
            role: payload.role,
        },
    });
}
