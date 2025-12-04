// AuthContext.js
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // AUTO-LOGIN FROM HTTPONLY COOKIE
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch("/api/auth/me");
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user || null);
                } else {
                    setUser(null);
                }
            } catch (err) {
                setUser(null);
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    // LOGIN
    const login = async (email, password) => {
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                return { error: data.error || "Login failed" };
            }

            // Login success — update state
            setUser(data.user);
            return data;

        } catch (err) {
            return { error: "Network error" };
        }
    };

    // LOGOUT - clears auth token cookie + resets user state
    const logout = async () => {
        try {
            await fetch("/api/auth/logout", {
                method: "POST"
            });
        } finally {
            setUser(null);
        }
    };

    const isAuthenticated = !!user;
    const isAdmin = user?.role === "admin";
    const isVendor = user?.role === "vendor";

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                loading,
                isAuthenticated,
                isAdmin,
                isVendor,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
