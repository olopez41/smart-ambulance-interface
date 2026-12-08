import React from 'react';
import {
    Cross,
    LayoutDashboard,
    ClipboardPlus,
    FilePenLine,
    History,
    Hospital,
    LogOut
} from 'lucide-react';

// Main sidebar navigation
function Sidebar({ activePage, onNavigate, onLogout }) {

    // Navigation options
    const navigation = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'record', label: 'Record Patient Information', icon: ClipboardPlus },
        { id: 'update', label: 'Update Patient Information', icon: FilePenLine },
        { id: 'history', label: 'Patient History', icon: History },
        { id: 'handoff', label: 'Hospital Handoff', icon: Hospital }
    ];

    return (
        <aside className="sidebar">

            {/* Application branding */}
            <div className="sidebar-brand">
                <Cross size={32} fill="currentColor" />
                <div>
                    <h2>EMS Interface</h2>
                    <p>Unit A-12</p>
                </div>
            </div>

            {/* Navigation menu */}
            <nav className="sidebar-nav" aria-label="Main navigation">
                {navigation.map((item) => (
                    <button
                        key={item.id}
                        className={activePage === item.id ? 'nav-item active' : 'nav-item'}
                        onClick={() => onNavigate(item.id)}
                        aria-current={activePage === item.id ? 'page' : undefined}
                    >
                        <item.icon size={21} aria-hidden="true" />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Crew information */}
            <div className="sidebar-footer">
                <div className="crew-info">
                    <strong>EMS Crew</strong>
                    <p>Unit A-12</p>
                </div>

                <button className="logout-button" onClick={onLogout}>
                    <LogOut size={20} aria-hidden="true" />
                    <span>Sign out</span>
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;