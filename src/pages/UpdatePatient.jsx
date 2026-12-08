import React, { useState } from 'react';
import { ArrowLeft, Search, CheckCircle } from 'lucide-react';

// Patient fields and their labels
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

// Update patient information page
function UpdatePatient({ patientRecords, onBack, onUpdate }) {

    const [query, setQuery] = useState('');
    const [selectedId, setSelectedId] = useState(null);
    const [editFields, setEditFields] = useState(null);
    const [showSuccess, setShowSuccess] = useState(false);

    // Only display active patients
    const activeRecords = patientRecords.filter(
        patient => patient.status !== 'Handed Off'
    );

    // Search by patient name or ID
    const matchingRecords = activeRecords.filter(patient => {
        const name = patient.fields?.name?.value || '';
        const id = patient.patientId || '';

        return name.toLowerCase().includes(query.toLowerCase()) ||
            id.toLowerCase().includes(query.toLowerCase());
    });

    const selectedPatient = activeRecords.find(
        patient => patient.id === selectedId
    );

    // Display patient information
    function displayField(field) {
        if (!field?.value) return 'Not Recorded';

        return field.status === 'uncertain'
            ? `${field.value} (Unconfirmed)`
            : field.value;
    }

    // Open the patient editing dialog
    function startEditing() {
        const fields = {};

        Object.keys(fieldLabels).forEach(field => {
            fields[field] = {
                value: selectedPatient.fields?.[field]?.value || '',
                status: selectedPatient.fields?.[field]?.status || 'incomplete'
            };
        });

        setEditFields(fields);
    }

    // Update a patient field
    function updateField(field, value) {
        setEditFields(current => ({
            ...current,
            [field]: {
                value: value,
                status: !value.trim()
                    ? 'incomplete'
                    : current[field].status === 'uncertain'
                        ? 'uncertain'
                        : 'complete'
            }
        }));
    }

    // Mark entered information as uncertain
    function toggleUncertain(field) {
        setEditFields(current => ({
            ...current,
            [field]: {
                ...current[field],
                status: !current[field].value.trim()
                    ? 'incomplete'
                    : current[field].status === 'uncertain'
                        ? 'complete'
                        : 'uncertain'
            }
        }));
    }

    // Confirm patient changes
    function confirmUpdate() {
        onUpdate({
            ...selectedPatient,
            fields: editFields,
            lastUpdated: new Date().toISOString()
        });

        setEditFields(null);
        setShowSuccess(true);
    }

    return (
        <div className="update-page">

            <header className="record-header">
                <button
                    className="back-button"
                    onClick={onBack}
                    aria-label="Back to dashboard"
                >
                    <ArrowLeft size={24} />
                </button>

                <h1>Update Patient Information</h1>
            </header>

            {/* Patient selection */}
            <section className="update-panel">
                <h2>Select Patient</h2>

                <div className="patient-search">
                    <Search size={20} />

                    <input
                        type="search"
                        aria-label="Search patient name or ID"
                        placeholder="Search patient name or ID"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                </div>

                <div className="patient-results">
                    {matchingRecords.length === 0 ? (
                        <p className="empty-results">
                            No Active Patient Records Found
                        </p>
                    ) : (
                        matchingRecords.map(patient => (
                            <label
                                key={patient.id}
                                className={`patient-result ${
                                    selectedId === patient.id
                                        ? 'selected-patient'
                                        : ''
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="selected-patient"
                                    checked={selectedId === patient.id}
                                    onChange={() => setSelectedId(patient.id)}
                                />

                                <strong>
                                    {patient.fields?.name?.value || 'Unnamed Patient'}
                                </strong>

                                <span>
                                    ID: {patient.patientId || 'Legacy Record'}
                                </span>

                                <span>
                                    Last Updated: {
                                        new Date(patient.lastUpdated).toLocaleString()
                                    }
                                </span>
                            </label>
                        ))
                    )}
                </div>
            </section>

            {/* Current patient summary */}
            <section className="update-panel">
                <h2>Current Information (Summary)</h2>

                {selectedPatient ? (
                    <div className="summary-content">
                        <div>
                            <h3>
                                {selectedPatient.fields?.name?.value || 'Unnamed Patient'}
                            </h3>

                            <p>
                                <strong>Condition: </strong>
                                {displayField(selectedPatient.fields?.currentCondition)}
                            </p>

                            <p>
                                <strong>Last Vitals: </strong>
                                HR {displayField(selectedPatient.fields?.heartRate)}
                                {' | '}
                                BP {displayField(selectedPatient.fields?.bloodPressure)}
                                {' | '}
                                RR {displayField(selectedPatient.fields?.respiratoryRate)}
                                {' | '}
                                SpO₂ {displayField(selectedPatient.fields?.oxygenSaturation)}
                                {' | '}
                                Temp {displayField(selectedPatient.fields?.temperature)}
                            </p>
                        </div>

                        <button
                            className="save-button"
                            onClick={startEditing}
                        >
                            Edit/Update
                        </button>
                    </div>
                ) : (
                    <p className="empty-results">
                        Select a patient to view their current information.
                    </p>
                )}
            </section>

            <div className="record-actions">
                <button className="save-button" onClick={onBack}>
                    Next
                </button>
            </div>

            {/* Edit patient dialog */}
            {editFields && (
                <div className="modal-overlay">
                    <div
                        className="confirmation-modal edit-patient-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Edit patient information"
                    >
                        <h2>Edit Patient Information</h2>

                        <p>
                            Update patient details and mark uncertain information
                            before confirming.
                        </p>

                        <div className="edit-patient-grid">
                            {Object.entries(fieldLabels).map(([field, label]) => (
                                <div className="edit-field" key={field}>

                                    <label>
                                        <span>{label}</span>

                                        {field === 'gender' ||
                                         field === 'currentCondition' ? (
                                            <select
                                                className={`field-control field-${editFields[field].status}`}
                                                value={editFields[field].value}
                                                onChange={e => updateField(field, e.target.value)}
                                            >
                                                <option value="">Not Recorded</option>

                                                {(field === 'gender'
                                                    ? ['Male', 'Female']
                                                    : ['Stable', 'Unstable', 'Critical']
                                                ).map(option => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : ['medicalHistory', 'medications', 'allergies'].includes(field) ? (
                                            <textarea
                                                className={`field-control field-${editFields[field].status}`}
                                                value={editFields[field].value}
                                                onChange={e => updateField(field, e.target.value)}
                                            />
                                        ) : (
                                            <input
                                                className={`field-control field-${editFields[field].status}`}
                                                type="text"
                                                value={editFields[field].value}
                                                onChange={e => updateField(field, e.target.value)}
                                            />
                                        )}
                                    </label>

                                    <label className="uncertain-toggle">
                                        <input
                                            type="checkbox"
                                            disabled={!editFields[field].value.trim()}
                                            checked={editFields[field].status === 'uncertain'}
                                            onChange={() => toggleUncertain(field)}
                                        />

                                        Mark as Uncertain
                                    </label>

                                    {editFields[field].status === 'incomplete' && (
                                        <span className="incomplete-label">
                                            Incomplete Information
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="modal-actions">
                            <button
                                className="cancel-button"
                                onClick={() => setEditFields(null)}
                            >
                                Cancel
                            </button>

                            <button
                                className="save-button"
                                onClick={confirmUpdate}
                            >
                                Confirm Update
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Successful update notification */}
            {showSuccess && (
                <div className="modal-overlay">
                    <div
                        className="confirmation-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Patient update successful"
                    >
                        <CheckCircle size={40} className="success-icon" />

                        <h2>Patient Information Updated</h2>

                        <p>
                            The patient record has been successfully updated.
                        </p>

                        <div className="modal-actions">
                            <button
                                className="save-button"
                                onClick={() => setShowSuccess(false)}
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default UpdatePatient;