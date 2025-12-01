import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="container p-8 text-center">
            <h1 className="text-3xl mb-4">Bienvenido a AlpesCab</h1>
            <p className="text-muted mb-8">Tu solución de transporte seguro y confiable.</p>

            <div className="grid grid-cols-2 gap-8" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div className="card">
                    <h2 className="text-xl mb-4">Para Pasajeros</h2>
                    <p className="text-sm text-muted mb-4">Viaja cómodo, pide comida o envía mercancía.</p>
                    <Link to="/register-user" className="btn btn-primary btn-block">Registrarse</Link>
                </div>

                <div className="card">
                    <h2 className="text-xl mb-4">Para Conductores</h2>
                    <p className="text-sm text-muted mb-4">Gana dinero conduciendo tu propio vehículo.</p>
                    <Link to="/register-driver" className="btn btn-secondary btn-block">Unirse como Conductor</Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
