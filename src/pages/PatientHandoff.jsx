//Update imports for the search functionality
import React, {useState}from 'react';
import { ArrowLeft, Search } from 'lucide-react';



// Hospital handoff page
function PatientHandoff({ patientRecords, onBack, onUpdate }) {
    //statevariables, same as used in Update Patient's search
    const [query, setQuery] = useState('')
    //selectedId is null because nothing should be selected on page load
    const[selectedId, setSelectedId] = useState(null)
    //Handoff confirmation tracker
    const [handoffConfirmed, setHandoffConfirmed] =useState(false);
    //Receiving hospital state
    const [receivingHospital, setReceivingHospital] = useState('');

    //ONLY display active patients
    //Can't handoff patients that were already handed off
    const activeRecords = patientRecords.filter(
        patient=>patient.status !== 'Handed Off'
    )

    //Also same logic in Update Patient
    //To search by either name or ID
    const matchingRecords = activeRecords.filter(patient=>{
        const name = patient.fields?.name?.value || '';
        const id=patient.patientId ||'';
        return name.toLowerCase().includes(query.toLowerCase())||
        id.toLowerCase().includes(query.toLowerCase());
    });

    //Reusing same logic
    const selectedPatient=activeRecords.find(patient=>patient.id === selectedId);

    //Check for uncertain or not recorded patient info in selected patient
    //Will be used later for button logic
    const hasIncomplete = Object.values(selectedPatient?.fields || {}
    ).some(field=>field.status=== 'incomplete'|| field.status=== 'uncertain');

    //Reusing DisplayField function from Updaate to display the patient info
    function displayField(field) {
        if (!field?.value)return 'Not Recorded';
        return field.status === 'uncertain'? `${field.value} (Unconfirmed)`:field.value;
    }

    //Function to handle the handoff confirmation
    function handleConfirmHandoff() {
        if (!selectedPatient || !receivingHospital || !handoffConfirmed) {
            return;
        }

        const timeStamp = new Date().toISOString();

        const updatedPatient = {
            ...selectedPatient,
            status: 'Handed Off',
            receivingHospital: receivingHospital,
            handoffTimestamp: timeStamp,
            lastUpdated: timeStamp,
            handoffConfirmed: true
        };

        onUpdate(updatedPatient);

        setSelectedId(null);
        setQuery('');
        setReceivingHospital('');
        setHandoffConfirmed(false);
        
        // Returns user back to dashboard after handoff is confirmed
        onBack();
    
    }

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
            

            {/*//Copied over the interface for patient search from UpdatePatient
            //uses the same logic and divs*/}
            {/* Patient selection */}
            <section className="handoff-panel">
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
                                    onChange={() => {
                                        setSelectedId(patient.id);
                                        setHandoffConfirmed(false);
                                        //Reset receiving hospital selection when a new patient is selected
                                        setReceivingHospital('');
                                    }}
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

            {/* Patient Information in Handoff Screen */}

           {/* //Added conditional to the patient display
            //Only renders if a patient was selected */}
            {selectedPatient && (
            <section className="handoff-panel">
                <h2>Patient Handoff Information</h2>


            {/*Corrected details section by accurately pulling the patient info*/}
            <div className="handoff-information">
                <div className="handoff-details">
                    <p>Patient Name: {displayField(selectedPatient.fields?.name)}</p>
                    <p>Patient ID: {selectedPatient.patientId}</p> 
                
                    
                <p>Current Condition: {displayField(selectedPatient.fields?.currentCondition)}</p>
                <p>Allergies: {displayField(selectedPatient.fields?.allergies)}</p>  

                </div>
                {/*Separate div for the vital signs*/} 

                <div className="handoff-vitals">
                    <h3>Latest Vital Signs</h3>
                    <p>Blood Pressure: {displayField(selectedPatient.fields?.bloodPressure)}</p>
                    <p>Heart Rate: {displayField(selectedPatient.fields?.heartRate)}</p>
                    <p>Respiratory Rate: {displayField(selectedPatient.fields?.respiratoryRate)}</p>
                    <p>Oxygen Saturation: {displayField(selectedPatient.fields?.oxygenSaturation)}</p>
                    <p>Temperature: {displayField(selectedPatient.fields?.temperature)}</p>
                </div>  
            </div>

            </section>
            )}

            {/* Hospital Transfer Details */}
            <section className="handoff-panel">
                <h2>Hospital Transfer Details</h2>
                <div className="handoff-transfer-details">
                    <label className="handoff-field">

                        <span>Receiving Hospital:</span>

                        <select value={receivingHospital} onChange={e => setReceivingHospital(e.target.value)}>
                            <option value="">Select Receiving Hospital</option>
                            <option value="Hospital A">Central Memorial Hospital</option>
                            <option value="Hospital B">City General Hospital</option>
                            <option value="Hospital C">Regional Medical Center</option>
                        </select>
                    </label>
                    {/*Adding the checkboxes for handoff*/}
                    <div className="handoff-confirmations">
                        <label className="handoff-checkbox">
                            <input
                                type="checkbox"
                                checked={handoffConfirmed}
                                onChange={e=> setHandoffConfirmed(e.target.checked)}
                                disabled={!selectedPatient}
                            />
                            Patient and their information has been handed off to staff.
                        </label>
                        {/*This checkbox is not checked by the user. It is a marker
                        to display whether there's incomplete info on the record*/}
                        <label className="handoff-checkbox">
                            <input
                                type="checkbox"
                                checked={hasIncomplete}
                                disabled
                            />
                            Patient Information Incomplete/Unknown
                        </label>
                    </div>
                </div>
            </section>

            {/*Adding the action button for handoff*/}
            <div className="handoff-action">
                <button 
                    className="confirm-handoff-button"
                    type="button"
                    disabled={!selectedPatient|| !receivingHospital || !handoffConfirmed}
                    onClick={handleConfirmHandoff}
                >Confirm Handoff</button>
            </div>
        </div>
    );
}
export default PatientHandoff;