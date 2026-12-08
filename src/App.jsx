import React, { useState, useEffect } from 'react';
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

    // Load saved patient records
const [patientRecords, setPatientRecords] = useState(() => {
    try {
        const savedRecords = localStorage.getItem('patientRecords');
        return savedRecords ? JSON.parse(savedRecords) : [];
    } catch {
        return [];
    }
});

// Store patient records when changes occur
useEffect(() => {
    localStorage.setItem(
        'patientRecords',
        JSON.stringify(patientRecords)
    );
}, [patientRecords]);

    // Page titles
    const pageTitles = {
        dashboard: 'Dashboard',
        record: 'Record Patient Information',
        update: 'Update Patient Information',
        history: 'Patient History',
        handoff: 'Hospital Handoff'
    };

    // Add a new patient record
function handleSavePatient(patientRecord) {
    setPatientRecords(current => [
        patientRecord,
        ...current
    ]);

    setActivePage('dashboard');
}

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
        <Dashboard
    onNavigate={setActivePage}
    patientRecords={patientRecords}
/>
    )}

    {activePage === 'record' && (
    <RecordPatient
        onCancel={() => setActivePage('dashboard')}
        onSave={handleSavePatient}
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