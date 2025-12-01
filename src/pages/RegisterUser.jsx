import React, { useState } from 'react';
import client from '../api/client';

const RegisterUser = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        celular: '',
        cedula: '',
        tarjetaCredito: {
            numero: '',
            nombre: '',
            vencimiento: '',
            cvv: ''
        }
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('tc_')) {
            const field = name.split('_')[1];
            setFormData(prev => ({
                ...prev,
                tarjetaCredito: { ...prev.tarjetaCredito, [field]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const payload = {
                nombre: formData.nombre,
                correo: formData.email,
                celular: formData.celular,
                cedula: formData.cedula,
                tipo: 'SERVICIO',
                datosPago: formData.tarjetaCredito // Changed from tarjetaCredito to datosPago
            };
            await client.post('/usuarios/servicio/new', payload);
            setStatus('success');
            setFormData({
                nombre: '', email: '', celular: '', cedula: '',
                tarjetaCredito: { numero: '', nombre: '', vencimiento: '', cvv: '' }
            });
        } catch (error) {
            console.error(error);
            setStatus({ type: 'error', message: error.response?.data || 'Error al registrar usuario.' });
        }
    };

    return (
        <div className="container p-8">
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h1 className="text-2xl mb-6 text-center">Registro de Usuario</h1>

                {status === 'success' && (
                    <div className="p-4 mb-4 text-center" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: 'var(--color-success)', borderRadius: 'var(--radius-md)' }}>
                        Usuario registrado exitosamente!
                    </div>
                )}

                {status?.type === 'error' && (
                    <div className="p-4 mb-4 text-center" style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: 'var(--color-error)', borderRadius: 'var(--radius-md)' }}>
                        {typeof status.message === 'string' ? status.message : JSON.stringify(status.message)}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input name="nombre" placeholder="Nombre Completo" value={formData.nombre} onChange={handleChange} required />
                    <input name="email" type="email" placeholder="Correo Electrónico" value={formData.email} onChange={handleChange} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input name="celular" placeholder="Celular" value={formData.celular} onChange={handleChange} required />
                        <input name="cedula" placeholder="Cédula" value={formData.cedula} onChange={handleChange} required />
                    </div>

                    <h3 className="text-lg mt-4 mb-2">Tarjeta de Crédito</h3>
                    <input name="tc_numero" placeholder="Número de Tarjeta" value={formData.tarjetaCredito.numero} onChange={handleChange} required />
                    <input name="tc_nombre" placeholder="Nombre en la Tarjeta" value={formData.tarjetaCredito.nombre} onChange={handleChange} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input name="tc_vencimiento" placeholder="MM/YY" value={formData.tarjetaCredito.vencimiento} onChange={handleChange} required />
                        <input name="tc_cvv" placeholder="CVV" value={formData.tarjetaCredito.cvv} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn btn-primary mt-4" disabled={status === 'loading'}>
                        {status === 'loading' ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterUser;
