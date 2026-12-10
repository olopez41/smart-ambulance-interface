import React from 'react';

function PatientHandoff({ patientRecords, onBack }) {
    return (
        <div>
            <h1>Hospital Handoff</h1>
            <p>Temporary placeholder, will replace with content later.</p>

            <button onClick={onBack}>
                Go Back to Dashboard
            </button>
        </div>
    );
}
export default PatientHandoff;