import cookie from "cookie";
import process from "next/dist/build/webpack/loaders/resolve-url-loader/lib/postcss";

export default function handler(req, res) {
    if (req.method !== "GET" && req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    // Clear the JWT cookie
    res.setHeader(
        "Set-Cookie",
        cookie.serialize("token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 0, // Delete immediately
        })
    );

    return res.status(200).json({ message: "Logged out successfully" });
}
