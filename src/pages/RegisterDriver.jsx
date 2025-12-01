import React, { useState } from 'react';
import client from '../api/client';

const RegisterDriver = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        celular: '',
        cedula: ''
    });
    const [status, setStatus] = useState('');
    const [createdId, setCreatedId] = useState(null);
    const [lastResponse, setLastResponse] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const payload = {
                nombre: formData.nombre,
                correo: formData.email, // Map email to correo
                celular: formData.celular,
                cedula: formData.cedula,
                tipo: 'CONDUCTOR',
                vehiculosPlacas: []
            };
            const res = await client.post('/usuarios/conductor/new', payload);
            setStatus('success');
            setLastResponse(res.data);
            setCreatedId(res.data.id || res.data._id || res.data.insertedId);
            setFormData({ nombre: '', email: '', celular: '', cedula: '' });
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <div className="container p-8">
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h1 className="text-2xl mb-6 text-center">Registro de Conductor</h1>

                {status === 'success' && (
                    <div className="p-4 mb-4 text-center" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: 'var(--color-success)', borderRadius: 'var(--radius-md)' }}>
                        <p>Conductor registrado exitosamente!</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="p-4 mb-4 text-center" style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: 'var(--color-error)', borderRadius: 'var(--radius-md)' }}>
                        Error al registrar conductor. Intente nuevamente.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input name="nombre" placeholder="Nombre Completo" value={formData.nombre} onChange={handleChange} required />
                    <input name="email" type="email" placeholder="Correo Electrónico" value={formData.email} onChange={handleChange} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input name="celular" placeholder="Celular" value={formData.celular} onChange={handleChange} required />
                        <input name="cedula" placeholder="Cédula" value={formData.cedula} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn btn-primary mt-4" disabled={status === 'loading'}>
                        {status === 'loading' ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterDriver;
