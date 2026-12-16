import React, { useState, useEffect } from 'react';

// Application pages and components
import Login from './pages/Login.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import RecordPatient from './pages/RecordPatient.jsx';
import UpdatePatient from './pages/UpdatePatient.jsx';
//Bug, Patient History page wasn't imported which lead to white screen on navigation
import PatientHistory from './pages/PatientHistory.jsx';

import PatientHandoff from './pages/PatientHandoff.jsx';

import './styles/sidebar.css';
import './styles/layout.css';
import './styles/dashboard.css';
import './styles/record.css';
import './styles/update.css';
import './styles/history.css';
import './styles/handoff.css';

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

    // Add a new patient record
    function handleSavePatient(patientRecord) {
        setPatientRecords(current => {
            const nextNumber = Math.max(
                0,
                ...current.map(patient =>
                    Number(patient.patientId?.replace('EMS-', '')) || 0
                )
            ) + 1;

            return [
                {
                    ...patientRecord,
                    patientId: `EMS-${String(nextNumber).padStart(4, '0')}`
                },
                ...current
            ];
        });

        setActivePage('dashboard');
    }

    // Update an existing patient record
    function handleUpdatePatient(updatedRecord) {
        setPatientRecords(current =>
            current.map(patient =>
                patient.id === updatedRecord.id
                    ? updatedRecord
                    : patient
            )
        );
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

                {/* Dashboard */}
                {activePage === 'dashboard' && (
                    <Dashboard
                        onNavigate={setActivePage}
                        patientRecords={patientRecords}
                    />
                )}

                {/* Record patient information */}
                {activePage === 'record' && (
                    <RecordPatient
                        onCancel={() => setActivePage('dashboard')}
                        onSave={handleSavePatient}
                    />
                )}

                {/* Update patient information */}
                {activePage === 'update' && (
                    <UpdatePatient
                        patientRecords={patientRecords}
                        onBack={() => setActivePage('dashboard')}
                        onUpdate={handleUpdatePatient}
                    />
                )}

                {/* Patient history */}
                {activePage === 'history' && (
                    <PatientHistory
                        patientRecords={patientRecords}
                        onBack={() => setActivePage('dashboard')}
                    />
                )}

                {/* Hospital handoff */}
                {activePage === 'handoff' && (
                    <PatientHandoff
                        patientRecords={patientRecords}
                        onBack={() => setActivePage('dashboard')}
                        onUpdate={handleUpdatePatient}
                    />
                )}

            </main>

        </div>
    );
}

export default App;