import { useContext, useState } from "react";
import { AuthContext } from "@/components/AuthContext";

export default function LoginForm() {
    const { login, loading } = useContext(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const result = await login(email, password);

        if (result.error) {
            setError(result.error);
            return;
        }

        // clear form
        setEmail("");
        setPassword("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="login-form"
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                maxWidth: "300px",
            }}
        >
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ padding: "0.5rem" }}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ padding: "0.5rem" }}
            />

            {error && (
                <p style={{ color: "red", fontSize: "0.9rem" }}>
                    {error}
                </p>
            )}

            <button
                type="submit"
                disabled={loading}
                style={{
                    padding: "0.5rem 1rem",
                    opacity: loading ? 0.6 : 1,
                    cursor: loading ? "not-allowed" : "pointer",
                }}
            >
                {loading ? "Checking..." : "Login"}
            </button>
        </form>
    );
}
