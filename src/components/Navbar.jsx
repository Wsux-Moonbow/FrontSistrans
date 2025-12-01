import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
            <div className="container flex items-center justify-between p-4">
                <Link to="/" className="text-2xl" style={{ color: 'var(--color-primary)' }}>
                    AlpesCab
                </Link>
                <div className="flex gap-4">
                    <Link to="/register-user" className="text-sm">Usuario</Link>
                    <Link to="/register-driver" className="text-sm">Conductor</Link>
                    <Link to="/service-request" className="text-sm">Pedir Viaje</Link>
                    <Link to="/history" className="text-sm">Historial</Link>
                    <Link to="/driver-dashboard" className="text-sm">Panel Conductor</Link>
                    <Link to="/stats" className="text-sm">Estadísticas</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
