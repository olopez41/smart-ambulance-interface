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

            <div className="handoff-information">
                <div className="handoff-details">
                    <p>Patient Name: -</p>
                    <p>Patient ID: -</p> 
                </div>
                    
                <p>Current Condition: -</p>
                <p>Latest Vital Signs: -</p>
                <p>Allergies: -</p>     
            </div>

            </section>

            {/* Hospital Transfer Details */}
            <section className="handoff-panel">
                <h2>Hospital Transfer Details</h2>
                <div className="handoff-transfer-details">
                    <label className="handoff-field">

                        <span>Receiving Hospital:</span>

                        <select defaultValue="">
                            <option value="">Select Receiving Hospital</option>
                            <option value="Hospital A">Hospital A</option>
                            <option value="Hospital B">Hospital B</option>
                            <option value="Hospital C">Hospital C</option>
                        </select>
                    </label>
                </div>
            </section>
        </div>
    );
}
export default PatientHandoff;