import { Package, Radio, ShieldCheck, Activity } from "lucide-react";

export default function AuthLayout({ children }) {
    return (
        <div className="auth-layout">

            {/* LEFT SIDE */}
            <section className="auth-left">

                <div className="auth-brand">
                    <div className="brand-icon">
                        <Package size={25} />
                    </div>
                    <span>EyeROV</span>
                    <span className="brand-subtitle">Equipment Tracker</span>
                </div>

                <div className="auth-intro">
                    <span className="eyebrow">
                        EQUIPMENT MANAGEMENT SYSTEM
                    </span>

                    <h1>
                        Manage your equipment.
                        <span> Stay in control.</span>
                    </h1>

                    <p>
                        A centralized platform to track equipment,
                        manage equipment types and monitor status
                        updates in real time.
                    </p>
                </div>

                <div className="feature-list">

                    <div className="feature-item">
                        <div className="feature-icon">
                            <Package size={21} />
                        </div>
                        <div>
                            <h4>Equipment Management</h4>
                            <p>Organize and manage all your equipment.</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <Radio size={21} />
                        </div>
                        <div>
                            <h4>Real-time Updates</h4>
                            <p>Monitor equipment status instantly.</p>
                        </div>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon">
                            <ShieldCheck size={21} />
                        </div>
                        <div>
                            <h4>Secure Access</h4>
                            <p>Access your workspace through login.</p>
                        </div>
                    </div>

                </div>
{/* 
                <div className="auth-dashboard-preview">

                    <div className="preview-header">
                        <div>
                            <span className="preview-dot"></span>
                            Equipment Overview
                        </div>
                        <Activity size={18} />
                    </div>

                

                    <div className="preview-status">
                        <span>System status</span>
                        <span className="live-indicator">
                            <i></i> Live monitoring
                        </span>
                    </div>

                </div> */}

                <div className="auth-footer">
                    © 2026 EyeROV Equipment Tracker
                </div>

            </section>

            {/* RIGHT SIDE */}
            <section className="auth-right">
                <div className="auth-form-wrapper">
                    {children}
                </div>
            </section>

        </div>
    );
}