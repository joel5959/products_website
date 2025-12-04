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
        password: "$2b$10$JcNMUHLWXizs2LOkWJyKtulir7c9M7AVzXvKNr6vOM3V1vKA0PKca", // admin123
        role: "admin"
    },
    {
        id: "2",
        email: "vendor@dc.ca",
        password: "$2b$10$LGvOGgXk4Su303XwVf9GvO4oSAFN66vU06iH7a4ZNm28aMxLimi9G", // vendor123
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
