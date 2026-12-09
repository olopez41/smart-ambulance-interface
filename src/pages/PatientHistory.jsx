import React, { useState } from 'react';
import { ArrowLeft, Search, FileText } from 'lucide-react';

// Patient history page
function PatientHistory({ patientRecords, onBack }) {

    const [query, setQuery] = useState('');
    const [selectedId, setSelectedId] = useState(null);
    const [showDetails, setShowDetails] = useState(false);

    // Search patient records
    const matchingRecords = patientRecords.filter(patient => {
        const name = patient.fields?.name?.value || '';
        const id = patient.patientId || '';

        return name.toLowerCase().includes(query.toLowerCase()) ||
            id.toLowerCase().includes(query.toLowerCase());
    });

    // Selected patient
    const selectedPatient = patientRecords.find(
        patient => patient.id === selectedId
    );

    // Patient field labels
    const fieldLabels = {
        name: 'Name',
        age: 'Age',
        gender: 'Gender',
        medicalHistory: 'Medical History',
        currentCondition: 'Current Condition',
        medications: 'Medications',
        allergies: 'Allergies',
        bloodPressure: 'Blood Pressure (mmHg)',
        heartRate: 'Heart Rate (bpm)',
        respiratoryRate: 'Respiratory Rate (breaths/min)',
        oxygenSaturation: 'Oxygen Saturation (%)',
        temperature: 'Temperature (°F)'
    };

    // Display recorded information
    function displayField(field) {
        if (!field?.value || field.status === 'incomplete') {
            return 'Not Recorded';
        }

        return field.status === 'uncertain'
            ? `${field.value} (Unconfirmed)`
            : field.value;
    }

    return (
        <div className="history-page">

            <header className="record-header">
                <button
                    className="back-button"
                    onClick={onBack}
                    aria-label="Back to dashboard"
                >
                    <ArrowLeft size={24} />
                </button>

                <h1>Patient History</h1>
            </header>

            {/* Search patient records */}
            <section className="update-panel">
                <h2>Search Patient</h2>

                <div className="patient-search">
                    <Search size={20} />

                    <input
                        type="search"
                        placeholder="Search patient name or ID"
                        aria-label="Search patient name or ID"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                </div>

                <div className="history-table-container">
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>Patient Name</th>
                                <th>Patient ID</th>
                                <th>Visit Date</th>
                                <th>Condition</th>
                            </tr>
                        </thead>

                        <tbody>
                            {matchingRecords.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="empty-results">
                                        No Patient Records Found
                                    </td>
                                </tr>
                            ) : (
                                matchingRecords.map(patient => (
                                   <tr
                                    key={patient.id}
                                    onClick={() => setSelectedId(patient.id)}
                                    className={
                                    selectedId === patient.id
                                 ? 'history-selected'
                                : ''
                             }
                            >
                                        <td>
                                            <button
                                                className="history-patient-button"
                                                onClick={() => setSelectedId(patient.id)}
                                                aria-pressed={selectedId === patient.id}
                                            >
                                                {patient.fields?.name?.value || 'Unnamed Patient'}
                                            </button>
                                        </td>

                                        <td>
                                            {patient.patientId || 'Legacy Record'}
                                        </td>

                                        <td>
                                            {new Date(patient.createdAt).toLocaleDateString()}
                                        </td>

                                        <td>
                                            <span className={`condition-label ${
                                                patient.status === 'Handed Off'
                                                    ? 'condition-completed'
                                                    : patient.fields?.currentCondition?.value === 'Critical'
                                                        ? 'condition-critical'
                                                        : patient.fields?.currentCondition?.value === 'Unstable'
                                                            ? 'condition-unstable'
                                                            : patient.fields?.currentCondition?.value === 'Stable'
                                                                ? 'condition-stable'
                                                                : 'condition-unknown'
                                            }`}>
                                                {patient.status === 'Handed Off'
                                                    ? 'Handed Off'
                                                    : displayField(patient.fields?.currentCondition)}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Patient record summary */}
            <section className="update-panel">
                <h2>Patient Record Summary</h2>

                {selectedPatient ? (
                    <div className="summary-content">
                        <div>
                            <h3>
                                {selectedPatient.fields?.name?.value || 'Unnamed Patient'}
                            </h3>

                            <p>
                                <strong>Patient ID: </strong>
                                {selectedPatient.patientId || 'Legacy Record'}
                            </p>

                            <p>
                                <strong>Visit Date: </strong>
                                {new Date(selectedPatient.createdAt).toLocaleDateString()}
                            </p>

                            <p>
                                <strong>Current Condition: </strong>
                                {displayField(selectedPatient.fields?.currentCondition)}
                            </p>

                            <p>
                                <strong>Medications: </strong>
                                {displayField(selectedPatient.fields?.medications)}
                            </p>

                            <p>
                                <strong>Status: </strong>
                                {selectedPatient.status}
                            </p>
                        </div>

                        <button
                            className="save-button history-details-button"
                            onClick={() => setShowDetails(true)}
                        >
                            <FileText size={20} />
                            View Details
                        </button>
                    </div>
                ) : (
                    <p className="empty-results">
                        Select a patient to view their record summary.
                    </p>
                )}
            </section>

            <div className="record-actions">
                <button className="save-button" onClick={onBack}>
                    Next
                </button>
            </div>

            {/* Full patient record */}
            {showDetails && selectedPatient && (
                <div className="modal-overlay">
                    <div
                        className="confirmation-modal history-details-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Patient record details"
                    >
                        <h2>Patient Record Details</h2>

                        <p>
                            Patient ID: {selectedPatient.patientId || 'Legacy Record'}
                        </p>

                        <div className="history-details-grid">
                            {Object.entries(fieldLabels).map(([field, label]) => (
                                <div className="history-detail" key={field}>
                                    <strong>{label}</strong>

                                    <span className={
                                        selectedPatient.fields?.[field]?.status === 'uncertain'
                                            ? 'detail-uncertain'
                                            : !selectedPatient.fields?.[field]?.value ||
                                              selectedPatient.fields?.[field]?.status === 'incomplete'
                                                ? 'detail-incomplete'
                                                : ''
                                    }>
                                        {displayField(selectedPatient.fields?.[field])}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Hospital handoff information */}
                        {selectedPatient.handoff && (
                            <section className="history-handoff">
                                <h3>Hospital Handoff</h3>

                                <p>
                                    Hospital: {selectedPatient.handoff.receivingHospital}
                                </p>

                                <p>
                                    Handoff Time: {selectedPatient.handoff.handoffTime}
                                </p>

                                <p>
                                    Information Status: {selectedPatient.handoff.informationStatus}
                                </p>
                            </section>
                        )}

                        <p className="history-timestamp">
                            Last Updated: {
                                new Date(selectedPatient.lastUpdated).toLocaleString()
                            }
                        </p>

                        <div className="modal-actions">
                            <button
                                className="save-button"
                                onClick={() => setShowDetails(false)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default PatientHistory;