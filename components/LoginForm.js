import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "@/components/AuthContext";

export default function LoginForm() {
    const { login, loading } = useContext(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const formRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const result = await login(email, password);

        if (result.error) {
            setError(result.error);
            return;
        }

        setEmail("");
        setPassword("");
        setIsOpen(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !loading) {
            handleSubmit(e);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (formRef.current && !formRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    return (
        <div style={{ position: "relative" }} ref={formRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    padding: "0.6rem 1.2rem",
                    background: "#6366f1",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "0.95rem",
                    fontWeight: "500",
                    transition: "all 0.3s ease",
                    boxShadow: "0 2px 8px rgba(99, 102, 241, 0.3)",
                }}
                onMouseEnter={(e) => {
                    e.target.style.background = "#4f46e5";
                    e.target.style.boxShadow = "0 4px 12px rgba(99, 102, 241, 0.4)";
                }}
                onMouseLeave={(e) => {
                    e.target.style.background = "#6366f1";
                    e.target.style.boxShadow = "0 2px 8px rgba(99, 102, 241, 0.3)";
                }}
            >
                Login
            </button>

            {isOpen && (
                <div
                    style={{
                        position: "absolute",
                        top: "calc(100% + 12px)",
                        right: "0",
                        background: "#1e293b",
                        borderRadius: "12px",
                        padding: "1.5rem",
                        minWidth: "320px",
                        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
                        zIndex: 1000,
                        animation: "slideDown 0.3s ease-out",
                        border: "1px solid rgba(148, 163, 184, 0.2)",
                    }}
                >
                    <style>{`
                        @keyframes slideDown {
                            from {
                                opacity: 0;
                                transform: translateY(-12px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                    `}</style>

                    <h3 style={{ margin: "0 0 1rem 0", fontSize: "1.2rem", color: "#f1f5f9" }}>
                        Welcome Back
                    </h3>

                    <div>
                        <div style={{ marginBottom: "1rem" }}>
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onKeyDown={handleKeyDown}
                                required
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    border: "1px solid rgba(148, 163, 184, 0.3)",
                                    borderRadius: "8px",
                                    fontSize: "0.95rem",
                                    boxSizing: "border-box",
                                    transition: "all 0.3s ease",
                                    background: "#0f172a",
                                    color: "#f1f5f9",
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = "#6366f1";
                                    e.target.style.boxShadow = "0 0 0 3px rgba(99, 102, 241, 0.1)";
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = "rgba(148, 163, 184, 0.3)";
                                    e.target.style.boxShadow = "none";
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: "1.25rem" }}>
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onKeyDown={handleKeyDown}
                                required
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    border: "1px solid rgba(148, 163, 184, 0.3)",
                                    borderRadius: "8px",
                                    fontSize: "0.95rem",
                                    boxSizing: "border-box",
                                    transition: "all 0.3s ease",
                                    background: "#0f172a",
                                    color: "#f1f5f9",
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = "#6366f1";
                                    e.target.style.boxShadow = "0 0 0 3px rgba(99, 102, 241, 0.1)";
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = "rgba(148, 163, 184, 0.3)";
                                    e.target.style.boxShadow = "none";
                                }}
                            />
                        </div>

                        {error && (
                            <div
                                style={{
                                    background: "rgba(239, 68, 68, 0.15)",
                                    color: "#fca5a5",
                                    padding: "0.75rem",
                                    borderRadius: "6px",
                                    fontSize: "0.85rem",
                                    marginBottom: "1rem",
                                    border: "1px solid rgba(239, 68, 68, 0.3)",
                                }}
                            >
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            style={{
                                width: "100%",
                                padding: "0.8rem",
                                background: loading ? "rgba(99, 102, 241, 0.5)" : "#6366f1",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                fontSize: "0.95rem",
                                fontWeight: "600",
                                cursor: loading ? "not-allowed" : "pointer",
                                transition: "all 0.3s ease",
                                opacity: loading ? 0.7 : 1,
                            }}
                            onMouseEnter={(e) => !loading && (e.target.style.background = "#4f46e5")}
                            onMouseLeave={(e) => !loading && (e.target.style.background = "#6366f1")}
                        >
                            {loading ? "Logging in..." : "Sign In"}
                        </button>
                    </div>

                    <div style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.85rem", color: "#94a3b8" }}>
                        Don't have an account?{" "}
                        <a
                            href="#"
                            style={{
                                color: "#a5b4fc",
                                textDecoration: "none",
                                fontWeight: "600",
                                transition: "color 0.3s ease",
                            }}
                            onMouseEnter={(e) => e.target.style.color = "#c7d2fe"}
                            onMouseLeave={(e) => e.target.style.color = "#a5b4fc"}
                        >
                            Sign up
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}