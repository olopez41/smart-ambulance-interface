import React, { useState } from 'react';
import { Cross, Eye, EyeOff } from 'lucide-react';
import '../styles/login.css';

// EMS crew login screen
function Login() {

    // Control password visibility
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="login-page">
            <section className="login-panel">

                <header className="login-header">
                    <div className="medical-symbol">
                        <Cross
                            size={40}
                            fill="currentColor"
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                    </div>

                    <p>EMERGENCY MEDICAL SERVICES</p>
                    <h1>Smart Ambulance Crew Interface</h1>
                    <p>Unit A-12 | Crew Access</p>
                </header>

                {/* Login form */}
                <form className="login-form">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Enter username"
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="password">Password</label>

                    {/* Password visibility */}
                    <div className="password-field">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            placeholder="Enter password"
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <button type="submit">Sign in</button>
                </form>

                <footer className="login-footer">
                    <p>Authorized crew personnel only.</p>
                    <p>Educational simulation — no real patient data.</p>
                </footer>

            </section>
        </main>
    );
}

export default Login;