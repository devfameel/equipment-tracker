import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Register() {

    const { register } = useAuth();
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await register({
                fullName,
                email,
                password
            });

            navigate("/login", {
                replace: true,
                state: { registered: true }
            });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.response?.data?.detail ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout>

            <div className="form-heading">
                <span className="form-eyebrow">GET STARTED</span>
                <h2>Create your account</h2>
                <p>Register to access the EyeROV equipment workspace.</p>
            </div>

            {error && (
                <div className="auth-error">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">

                <div className="form-group">
                    <label>Full name</label>
                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                </div>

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
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="auth-submit"
                    disabled={loading}
                >
                    {loading ? "Creating account..." : "Create Account"}
                </button>

            </form>

            <div className="auth-switch">
                Already have an account?
                <Link to="/login"> Sign in</Link>
            </div>

        </AuthLayout>
    );
}