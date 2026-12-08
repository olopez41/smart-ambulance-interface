import React from 'react';
import { Cross } from 'lucide-react';
import '../styles/login.css';

// EMS crew login screen
function Login() {
    return (
        <main className="login-page">
            <section className="login-panel">

                <header className="login-header">
                   <div className="medical-symbol">
    <Cross size={40} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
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
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter password"
                        autoComplete="current-password"
                        required
                    />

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