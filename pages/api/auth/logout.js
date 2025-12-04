const cookie = require('cookie')

export default function handler(req, res) {
    if (req.method !== "GET" && req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    // Delete the token cookie
    res.setHeader(
        "Set-Cookie",
        cookie.serialize("token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: new Date(0),   // <--- Forces deletion
        })
    );

    return res.status(200).json({ message: "Logged out successfully" });
}
