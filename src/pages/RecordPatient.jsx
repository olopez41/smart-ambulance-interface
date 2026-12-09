import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

// Record patient information page
function RecordPatient({ onCancel, onSave }) {

    // Patient form information
    const [values, setValues] = useState({
        name: '',
        age: '',
        gender: '',
        medicalHistory: '',
        currentCondition: '',
        medications: '',
        allergies: '',
        bloodPressure: '',
        heartRate: '',
        respiratoryRate: '',
        oxygenSaturation: '',
        temperature: ''
    });

    // Incomplete or uncertain patient information
    const [markingMode, setMarkingMode] = useState(false);
    const [markedFields, setMarkedFields] = useState({});

    // Confirmation dialog states
    const [showDiscard, setShowDiscard] = useState(false);
    const [savedRecord, setSavedRecord] = useState(null);

    // Mark or unmark a patient field
    function markField(field) {
        if (!markingMode) return;

        setMarkedFields(current => ({
            ...current,
            [field]: !current[field]
        }));
    }

    // Determine the field appearance
    function fieldClass(field) {
        if (!markedFields[field]) return 'field-control';

        return values[field].trim()
            ? 'field-control field-uncertain'
            : 'field-control field-incomplete';
    }

    // Update individual form fields
    function updateValue(field, value) {
        setValues(current => ({
            ...current,
            [field]: value
        }));
    }

    //Adding this to check if Save button can be clicked: If all fields are empty or unmarked, 
    //User can't click the button -> No completely empty records can be saved
    const canSave = Object.keys(values).every(field => values[field].trim() !== '' || markedFields[field])

    // Prepare patient information for saving
    function handleSave() {
        const fields = {};

        // Store each field and its information status
        Object.keys(values).forEach(field => {
            const value = values[field].trim();

            fields[field] = {
                value: value,
                status: !value
                    ? 'incomplete'
                    : markedFields[field]
                        ? 'uncertain'
                        : 'complete'
            };
        });

        // Create the patient record
        const patientRecord = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            lastUpdated: new Date().toISOString(),
            status: 'In Transport',
            fields: fields
        };

        setSavedRecord(patientRecord);
    }

    return (
        <div className="record-page">

            {/* Page header */}
            <header className="record-header">
                <button
                    className="back-button"
                    onClick={() => setShowDiscard(true)}
                    aria-label="Back to dashboard"
                    type="button"
                >
                    <ArrowLeft size={24} />
                </button>

                <h1>Record Patient Information</h1>
            </header>

            {/* Patient details */}
            <fieldset className="form-panel patient-details">
                <legend>Patient Details</legend>

                <div className="details-grid">

                    <label className="name-field">
                        <span>Name</span>
                        <input
                            className={fieldClass('name')}
                            onClick={() => markField('name')}
                            type="text"
                            value={values.name}
                            onChange={e => updateValue('name', e.target.value)}
                        />
                    </label>

                    <label className="age-field">
                        <span>Age</span>
                        <input
                            className={fieldClass('age')}
                            onClick={() => markField('age')}
                            type="text"
                            inputMode="numeric"
                            maxLength={3}
                            value={values.age}
                            onChange={e => updateValue('age', e.target.value.replace(/\D/g, ''))}
                        />
                    </label>

                    <label className="gender-field">
                        <span>Gender</span>
                        <select
                            className={fieldClass('gender')}
                            onClick={() => markField('gender')}
                            value={values.gender}
                            onChange={e => updateValue('gender', e.target.value)}
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </label>

                    <label>
                        <span>Medical History</span>
                        <textarea
                            className={fieldClass('medicalHistory')}
                            onClick={() => markField('medicalHistory')}
                            value={values.medicalHistory}
                            onChange={e => updateValue('medicalHistory', e.target.value)}
                        />
                    </label>

                    <label>
                        <span>Current Condition</span>
                        <select
                            className={fieldClass('currentCondition')}
                            onClick={() => markField('currentCondition')}
                            value={values.currentCondition}
                            onChange={e => updateValue('currentCondition', e.target.value)}
                        >
                            <option value="">Select Condition</option>
                            <option value="Stable">Stable</option>
                            <option value="Unstable">Unstable</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </label>

                    <label>
                        <span>Medications</span>
                        <textarea
                            className={fieldClass('medications')}
                            onClick={() => markField('medications')}
                            value={values.medications}
                            onChange={e => updateValue('medications', e.target.value)}
                        />
                    </label>

                    <label>
                        <span>Allergies</span>
                        <textarea
                            className={fieldClass('allergies')}
                            onClick={() => markField('allergies')}
                            value={values.allergies}
                            onChange={e => updateValue('allergies', e.target.value)}
                        />
                    </label>

                </div>
            </fieldset>

            {/* Patient vital signs */}
            <fieldset className="form-panel vital-signs">
                <legend>Vital Signs</legend>

                <div className="vitals-grid">

                    <label>
                        <span>Blood Pressure (mmHg)</span>
                        <input
                            className={fieldClass('bloodPressure')}
                            onClick={() => markField('bloodPressure')}
                            type="text"
                            placeholder="120/80"
                            maxLength={7}
                            value={values.bloodPressure}
                            onChange={e => updateValue('bloodPressure', e.target.value.replace(/[^0-9/]/g, ''))}
                        />
                    </label>

                    <label>
                        <span>Heart Rate (bpm)</span>
                        <input
                            className={fieldClass('heartRate')}
                            onClick={() => markField('heartRate')}
                            type="text"
                            inputMode="numeric"
                            maxLength={3}
                            value={values.heartRate}
                            onChange={e => updateValue('heartRate', e.target.value.replace(/\D/g, ''))}
                        />
                    </label>

                    <label>
                        <span>Respiratory Rate (breaths/min)</span>
                        <input
                            className={fieldClass('respiratoryRate')}
                            onClick={() => markField('respiratoryRate')}
                            type="text"
                            inputMode="numeric"
                            maxLength={3}
                            value={values.respiratoryRate}
                            onChange={e => updateValue('respiratoryRate', e.target.value.replace(/\D/g, ''))}
                        />
                    </label>

                    <label>
                        <span>Oxygen Saturation (%)</span>
                        <input
                            className={fieldClass('oxygenSaturation')}
                            onClick={() => markField('oxygenSaturation')}
                            type="text"
                            inputMode="numeric"
                            maxLength={3}
                            value={values.oxygenSaturation}
                            onChange={e => updateValue('oxygenSaturation', e.target.value.replace(/\D/g, ''))}
                        />
                    </label>

                    <label>
                        <span>Temperature (°F)</span>
                        <input
                            className={fieldClass('temperature')}
                            onClick={() => markField('temperature')}
                            type="text"
                            inputMode="decimal"
                            maxLength={5}
                            value={values.temperature}
                            onChange={e => updateValue('temperature', e.target.value.replace(/[^0-9.]/g, ''))}
                        />
                    </label>

                </div>
            </fieldset>

            {/* Incomplete patient information */}
            <section className="information-status">
                <label className="marking-toggle">
                    <input
                        type="checkbox"
                        checked={markingMode}
                        onChange={e => setMarkingMode(e.target.checked)}
                    />
                    <span>Patient Information Incomplete/Unknown</span>
                </label>

                {markingMode && (
                    <div className="marking-help">
                        <p>Select a field to mark its information status.</p>
                        <p>Red: Incomplete or missing information.</p>
                        <p>Amber: Entered information is uncertain.</p>
                        <p>Select a marked field again to remove its marking.</p>
                    </div>
                )}
            </section>

            {/* Form action buttons */}
            <div className="record-actions">
                <button
                    className="cancel-button"
                    type="button"
                    onClick={() => setShowDiscard(true)}
                >
                    Cancel
                </button>

                <button
                    className="save-button"
                    type="button"
                    onClick={handleSave}
                    //Check if the record can be saved. Uses the canSave variable calculation
                    //I added earlier 
                    disabled={!canSave}
                >
                    Save Patient Record
                </button>
            </div>

            {/* Discard confirmation */}
            {showDiscard && (
                <div className="modal-overlay">
                    <div
                        className="confirmation-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Discard patient record"
                    >
                        <h2>Discard Patient Record?</h2>

                        <p>
                            Any unsaved patient information will be lost.
                            Are you sure you want to continue?
                        </p>

                        <div className="modal-actions">
                            <button
                                className="cancel-button"
                                type="button"
                                onClick={() => setShowDiscard(false)}
                            >
                                Continue Editing
                            </button>

                            <button
                                className="discard-button"
                                type="button"
                                onClick={onCancel}
                            >
                                Discard Record
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Save confirmation */}
            {savedRecord && (
                <div className="modal-overlay">
                    <div
                        className="confirmation-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Confirm patient record"
                    >
                        <h2>Confirm Patient Record</h2>

                        <p>
                            Patient information is ready to be saved.
                            Please confirm to complete the record.
                        </p>

                        <div className="modal-actions">
                            <button
                                className="cancel-button"
                                type="button"
                                onClick={() => setSavedRecord(null)}
                            >
                                Continue Editing
                            </button>

                            <button
                                className="save-button"
                                type="button"
                                onClick={() => onSave(savedRecord)}
                            >
                                Confirm and Save
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default RecordPatient;