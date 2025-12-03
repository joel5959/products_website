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

            if (data.user) {
                setUser(data.user);
            }

            return data;
        } catch (err) {
            return { error: "Network error" };
        }
    };

    // LOGOUT
    const logout = async () => {
        try {
            await fetch("/api/auth/logout");
        } finally {
            setUser(null);
        }
    };

    // ROLE HELPERS
    const isAuthenticated = !!user;
    const isAdmin = user?.role === "admin";
    const isAuthor = user?.role === "author";

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                loading,
                isAuthenticated,
                isAdmin,
                isAuthor,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
