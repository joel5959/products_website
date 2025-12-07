// auth.js – Authentication + JWT utilities for Assignment 3
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// CONFIGURATION
const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_THIS_SECRET_IN_PRODUCTION";
const TOKEN_EXPIRY = "7d"; // Refresh recommended every 7 days


const users = [
    {
        id: "1",
        email: "admin@dc.ca",
        password: "$2b$10$yol6ckreLmUIhw6vi3w5WeHPO0Gxl6umU403RizkCPXgyKbNm6y9G", // admin123
        role: "admin"
    },
    {
        id: "2",
        email: "vendora@dc.ca",
        password: "$2b$10$L33y8YVf565BFCRgNcQWT..HjC5O/Be4UPy.9DfHt3lJCzCHiL3qu", // vendora123
        role: "vendor"
    },
    {
        id: "3",
        email: "vendorb@dc.ca",
        password: "$2b$10$XOesMjT6nO68dnwFFEaUNulK0yUtRRjXrVUaPjtL.XLKMcSD7JmTm", // vendor123
        role: "vendor"
    }
];

// PASSWORD HELPERS
export function hashPassword(password) {
    return bcrypt.hashSync(password, 10);
}

export function verifyPassword(inputPassword, storedHashedPassword) {
    return bcrypt.compareSync(inputPassword, storedHashedPassword);
}

// JWT HELPERS
export function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
        },
        JWT_SECRET,
        { expiresIn: TOKEN_EXPIRY }
    );
}

export function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null; // expired or invalid token
    }
}

// USER LOOKUP
export function findUserByEmail(email) {
    return users.find((u) => u.email === email);
}
