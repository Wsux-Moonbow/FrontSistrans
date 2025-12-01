import React, { useState } from 'react';
import client from '../api/client';

const History = () => {
    const [userId, setUserId] = useState('');
    const [services, setServices] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchHistory = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Fetch ALL services and filter client-side because the backend endpoint /servicios/usuario/{id} 
            // might be looking for 'usuarioId' instead of 'usuarioServicioId'.
            const res = await client.get('/servicios');
            const allServices = res.data;
            const userServices = allServices.filter(s => s.usuarioServicioId === userId);
            setServices(userServices);
        } catch (error) {
            console.error(error);
            setServices([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container p-8">
            <h1 className="text-2xl mb-6">Historial de Viajes</h1>

            <div className="card mb-8">
                <form onSubmit={fetchHistory} className="flex gap-4 items-end">
                    <div className="flex-1">
                        <label className="block text-sm mb-1">ID Usuario</label>
                        <input className="w-full" value={userId} onChange={e => setUserId(e.target.value)} required placeholder="Ingrese su ID" />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>Consultar</button>
                </form>
            </div>

            {loading && <p>Cargando...</p>}

            {services && (
                <div className="grid gap-4">
                    {services.length === 0 ? <p>No se encontraron viajes.</p> : (
                        services.map((s, i) => (
                            <div key={i} className="card">
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-primary">{s.tipoServicio}</span>
                                    <span className="text-sm text-muted">
                                        {s.horaInicio ? new Date(s.horaInicio).toLocaleDateString() + ' ' + new Date(s.horaInicio).toLocaleTimeString() : 'Fecha desconocida'}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-muted">Origen</p>
                                        <p>{s.ubicacionSalida?.direccion || 'Sin dirección'}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Costo</p>
                                        <p className="text-green-400 font-bold">${s.costoTotal?.toLocaleString()}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-muted">Estado</p>
                                        <span className={`badge ${s.estado === 'FINALIZADO' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
                                            {s.estado}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default History;
