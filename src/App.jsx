import React, { useState } from 'react';
import Login from './pages/Login.jsx';
import Sidebar from './components/Sidebar.jsx';
import './styles/sidebar.css';
import './styles/layout.css';
import Dashboard from './pages/Dashboard.jsx';
import './styles/dashboard.css';
import RecordPatient from './pages/RecordPatient.jsx';
import './styles/record.css';

// Main application component
function App() {

    // Application states
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activePage, setActivePage] = useState('dashboard');

    // Page titles
    const pageTitles = {
        dashboard: 'Dashboard',
        record: 'Record Patient Information',
        update: 'Update Patient Information',
        history: 'Patient History',
        handoff: 'Hospital Handoff'
    };

    // Sign out and reset navigation
    function handleLogout() {
        setIsLoggedIn(false);
        setActivePage('dashboard');
    }

    // Display login screen
    if (!isLoggedIn) {
        return <Login onLogin={() => setIsLoggedIn(true)} />;
    }

    // Main application layout
    return (
        <div className="app-layout">

            <Sidebar
                activePage={activePage}
                onNavigate={setActivePage}
                onLogout={handleLogout}
            />

            <main className="main-content">

   
    {activePage === 'dashboard' && (
        <Dashboard onNavigate={setActivePage} />
    )}

    {activePage === 'record' && (
        <RecordPatient
            onCancel={() => setActivePage('dashboard')}
        />
    )}

    {activePage !== 'dashboard' && activePage !== 'record' && (
        <h1>{pageTitles[activePage]}</h1>
    )}

</main>
        </div>
    );
}

export default App;