import React from 'react';
import {
    Users,
    ClipboardList,
    ClipboardCheck,
    TriangleAlert,
    ClipboardPlus,
    FilePenLine,
    History,
    Hospital
} from 'lucide-react';

// Main EMS dashboard
function Dashboard({ onNavigate, patientRecords = [] }) {

    // Check that patient records are valid
    const records = Array.isArray(patientRecords)
        ? patientRecords.filter(patient => patient && typeof patient === 'object')
        : [];

    // Calculate patient statistics
    const totalPatients = records.length;

    const activePatients = records.filter(
        patient => patient.status !== 'Handed Off'
    ).length;

    const incompleteRecords = records.filter(
        patient => !patient.fields || Object.values(patient.fields).some(
            field => !field || field.status !== 'complete'
        )
    ).length;

    const completedHandoffs = records.filter(
        patient => patient.status === 'Handed Off'
    ).length;

    return (
        <div className="dashboard">

            {/* Dashboard header */}
            <header className="dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Patient management and crew operations</p>
                </div>

                <div className="unit-status">
                    <span className="status-dot"></span>
                    Unit A-12 | On Duty
                </div>
            </header>

            {/* Patient statistics */}
            <section className="dashboard-stats">

                <div className="stat-card">
                    <Users size={24} />
                    <p>Active Patients</p>
                    <h2>{activePatients}</h2>
                </div>

                <div className="stat-card">
                    <ClipboardList size={24} />
                    <p>Total Patient Records</p>
                    <h2>{totalPatients}</h2>
                </div>

                <div className="stat-card stat-warning">
                    <TriangleAlert size={24} />
                    <p>Incomplete Records</p>
                    <h2>{incompleteRecords}</h2>
                </div>

                <div className="stat-card stat-success">
                    <ClipboardCheck size={24} />
                    <p>Completed Handoffs</p>
                    <h2>{completedHandoffs}</h2>
                </div>

            </section>

            {/* Patient management actions */}
            <section className="dashboard-actions">
                <h2>Patient Management</h2>

                <div className="action-grid">

                    <button
                        className="action-card"
                        onClick={() => onNavigate('record')}
                    >
                        <ClipboardPlus size={36} />
                        <span>Record Patient Information</span>
                    </button>

                    <button
                        className="action-card"
                        onClick={() => onNavigate('update')}
                    >
                        <FilePenLine size={36} />
                        <span>Update Patient Information</span>
                    </button>

                    <button
                        className="action-card"
                        onClick={() => onNavigate('history')}
                    >
                        <History size={36} />
                        <span>Patient History</span>
                    </button>

                    <button
                        className="action-card"
                        onClick={() => onNavigate('handoff')}
                    >
                        <Hospital size={36} />
                        <span>Hospital Handoff</span>
                    </button>

                </div>
            </section>

            {/* Recent patient records */}
            <section className="recent-patients">
                <h2>Recent Patients</h2>

                <div className="patient-table-container">
                    <table className="patient-table">
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Last Updated</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
    {records.length === 0 ? (
        <tr>
            <td colSpan={3} className="empty-table">
                No Recent Patient Data
            </td>
        </tr>
    ) : (
        records.map(patient => (
            <tr key={patient.id}>
                <td>
                    {patient.fields?.name?.value || 'Unnamed Patient'}
                </td>

                <td>
                    {new Date(patient.lastUpdated).toLocaleString([], {
                        dateStyle: 'short',
                        timeStyle: 'short'
                    })}
                </td>

                <td>
    <span className={`patient-status ${
        patient.status === 'Handed Off'
            ? 'status-completed'
            : 'status-transport'
    }`}>
        {patient.status}
    </span>
</td>
            </tr>
        ))
    )}
</tbody>
                    </table>
                </div>
            </section>

        </div>
    );
}

export default Dashboard;