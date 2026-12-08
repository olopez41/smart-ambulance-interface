import React, { useState } from 'react';
import Login from './pages/Login.jsx';

// Main application component
function App() {

    // Track login status
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Display login screen
    if (!isLoggedIn) {
        return <Login onLogin={() => setIsLoggedIn(true)} />;
    }

    // Temporary dashboard
    return (
        <main>
            <h1>EMS Dashboard</h1>
            <p>Welcome, Unit A-12.</p>
        </main>
    );
}

export default App;