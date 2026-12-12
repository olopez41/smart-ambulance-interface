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
                >
                    <ArrowLeft size={24} />
                </button>

                <h1>Hospital Handoff</h1>
            </header>

            {/* Patient Information in Handoff Screen */}
            <section className="handoff-panel">
                <h2>Patient Handoff Information</h2>

                <div className="handoff-details">
                    <p>Patient Name: {patientRecords.name}</p>
                    <p>Current Condition: {patientRecords.condition}</p>
                    <p>Latest Vital Signs: {patientRecords.vitalSigns}</p>
                    <p>Allergies: {patientRecords.allergies}</p>
                    <p>Patient ID: {patientRecords.id}</p>  
                </div>
            </section>
        </div>
    );
}
export default PatientHandoff;