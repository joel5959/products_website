import Link from "next/link";
import { useRouter } from "next/router";
import { AuthContext } from "@/components/AuthContext";
import LoginForm from "@/components/LoginForm";
import { useContext } from "react";

export default function NavBar({ links }) {
    const router = useRouter();
    const { user, logout } = useContext(AuthContext);

    const isActive = (pathname) => router.pathname === pathname;

    return (
        <nav
            style={{
                background: "#0f172a",
                padding: "1rem 2rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
                borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
            }}
            aria-label="Main Navigation"
        >
            <ul
                style={{
                    display: "flex",
                    gap: "2rem",
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    alignItems: "center",
                }}
            >
                <li>
                    <Link
                        href="/"
                        style={{
                            color: isActive('/') ? '#94a3b8' : '#64748b',
                            textDecoration: "none",
                            fontSize: "0.95rem",
                            fontWeight: isActive('/') ? "600" : "500",
                            transition: "color 0.3s ease",
                        }}
                        aria-current={isActive('/') ? 'page' : undefined}
                        onMouseEnter={(e) => !isActive('/') && (e.target.style.color = '#94a3b8')}
                        onMouseLeave={(e) => !isActive('/') && (e.target.style.color = '#64748b')}
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link
                        href="/about"
                        style={{
                            color: isActive('/about') ? '#94a3b8' : '#64748b',
                            textDecoration: "none",
                            fontSize: "0.95rem",
                            fontWeight: isActive('/about') ? "600" : "500",
                            transition: "color 0.3s ease",
                        }}
                        aria-current={isActive('/about') ? 'page' : undefined}
                        onMouseEnter={(e) => !isActive('/about') && (e.target.style.color = '#94a3b8')}
                        onMouseLeave={(e) => !isActive('/about') && (e.target.style.color = '#64748b')}
                    >
                        About
                    </Link>
                </li>
                <li>
                    <Link
                        href="/products"
                        style={{
                            color: isActive('/products') ? '#94a3b8' : '#64748b',
                            textDecoration: "none",
                            fontSize: "0.95rem",
                            fontWeight: isActive('/products') ? "600" : "500",
                            transition: "color 0.3s ease",
                        }}
                        aria-current={isActive('/products') ? 'page' : undefined}
                        onMouseEnter={(e) => !isActive('/products') && (e.target.style.color = '#94a3b8')}
                        onMouseLeave={(e) => !isActive('/products') && (e.target.style.color = '#64748b')}
                    >
                        Products
                    </Link>
                </li>
            </ul>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                {user ? (
                    <>
                        <span style={{ color: "#cbd5e1", fontSize: "0.9rem" }}>
                            Hello {user.email}
                        </span>
                        {user.role === "admin" && (
                            <Link
                                href="/dashboard"
                                style={{
                                    color: "#a5b4fc",
                                    textDecoration: "none",
                                    fontSize: "0.9rem",
                                    fontWeight: "500",
                                    transition: "color 0.3s ease",
                                }}
                                onMouseEnter={(e) => e.target.style.color = "#c7d2fe"}
                                onMouseLeave={(e) => e.target.style.color = "#a5b4fc"}
                            >
                                Admin Panel
                            </Link>
                        )}
                        <button
                            onClick={logout}
                            style={{
                                padding: "0.6rem 1.2rem",
                                background: "rgba(148, 163, 184, 0.15)",
                                color: "#94a3b8",
                                border: "1px solid rgba(148, 163, 184, 0.3)",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontSize: "0.85rem",
                                fontWeight: "500",
                                transition: "all 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = "rgba(148, 163, 184, 0.25)";
                                e.target.style.borderColor = "rgba(148, 163, 184, 0.5)";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = "rgba(148, 163, 184, 0.15)";
                                e.target.style.borderColor = "rgba(148, 163, 184, 0.3)";
                            }}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <LoginForm />
                )}
            </div>
        </nav>
    );
}
