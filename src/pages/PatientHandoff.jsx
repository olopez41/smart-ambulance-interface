import React from 'react';
import { ArrowLeft } from 'lucide-react';

// Hospital handoff page
function PatientHandoff({ patientRecords, onBack }) {
    return (
        <div className="handoff-page">

            {/* Page header */}
            <header className="handoff-header">
                <button
                    className="back-button"
                    onClick={onBack}
                    aria-label="Back to dashboard"
                    type="button"
                >
                    <ArrowLeft size={24} />
                </button>

                <h1>Hospital Handoff</h1>
            </header>
        </div>
    );
}
export default PatientHandoff;