import React, { useState } from 'react';
import { Cross, Eye, EyeOff, CircleAlert } from 'lucide-react';
import '../styles/login.css';

// EMS crew login screen
function Login({ onLogin }) {

    // Login states
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    // Check demo credentials
    function handleLogin(event) {
        event.preventDefault();

        if (username.trim() === 'emt' && password === 'demo123') {
            setError('');
            onLogin();
        } else {
            setError('Incorrect username or password. Please try again.');
        }
    }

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
                <form className="login-form" onSubmit={handleLogin}>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Enter username"
                        autoComplete="username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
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
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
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

                    {/* Login error message */}
                    {error && (
                        <div className="login-error" role="alert">
                            <CircleAlert size={18} aria-hidden="true" />
                            <span>{error}</span>
                        </div>
                    )}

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