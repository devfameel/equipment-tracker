import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login({ email, password });
            navigate("/", { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.response?.data?.detail ||
                "Invalid email or password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout>

            <div className="form-heading">
                <span className="form-eyebrow">WELCOME BACK</span>
                <h2>Sign in to your account</h2>
                <p>Enter your details to access your workspace.</p>
            </div>

            {error && (
                <div className="auth-error">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">

                <div className="form-group">
                    <label>Email address</label>
                    <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="auth-submit"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>

            </form>

            <div className="auth-switch">
                Don't have an account?
                <Link to="/register"> Create an account</Link>
            </div>

        </AuthLayout>
    );
}