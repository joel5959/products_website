import { findUserByEmail, generateToken, verifyPassword } from "@/lib/auth";
import cookie from "cookie";
import process from "next/dist/build/webpack/loaders/resolve-url-loader/lib/postcss";

export default function handler(req, res) {
    // Allow only POST
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { email, password } = req.body || {};

    // Basic field validation
    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    const user = findUserByEmail(email);

    // Security check: Valid user credentials
    if (!user || !verifyPassword(password, user.password)) {
        return res.status(401).json({ error: "Invalid email or password" });
    }

    // Generate JWT token for the user
    const token = generateToken(user);

    // Send token as httpOnly cookie
    res.setHeader(
        "Set-Cookie",
        cookie.serialize("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60, // 7 days
            path: "/",
        })
    );

    // Send success + user data
    return res.status(200).json({
        message: "Login successful",
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
        },
    });
}
