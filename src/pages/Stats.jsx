import React, { useState } from 'react';
import client from '../api/client';

const Stats = () => {
    const [activeTab, setActiveTab] = useState('top20');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    // Forms
    const [driverId, setDriverId] = useState('');
    const [usageForm, setUsageForm] = useState({ ciudad: 'Bogotá', fechaInicio: '2023-01-01', fechaFin: '2023-12-31' });

    const fetchTop20 = async () => {
        setLoading(true);
        try {
            const res = await client.get('/usuarios/servicios/top20');
            setResults(res.data);
        } catch (error) {
            console.error(error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchDriverEarnings = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await client.get(`/servicios/rfc3/conductor/${driverId}`);
            setResults(res.data);
        } catch (error) {
            console.error(error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsageStats = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await client.get('/servicios/rfc4/estadisticas', { params: usageForm });
            setResults(res.data);
        } catch (error) {
            console.error(error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container p-8">
            <h1 className="text-2xl mb-6">Estadísticas y Reportes</h1>

            <div className="tab-group">
                <button
                    className={`tab-button ${activeTab === 'top20' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('top20'); setResults(null); }}
                >
                    Top 20 Usuarios
                </button>
                <button
                    className={`tab-button ${activeTab === 'earnings' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('earnings'); setResults(null); }}
                >
                    Ganancias Conductor
                </button>
                <button
                    className={`tab-button ${activeTab === 'usage' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('usage'); setResults(null); }}
                >
                    Uso de Servicios
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    {activeTab === 'top20' && (
                        <div className="card">
                            <p className="mb-4">Consultar los 20 usuarios con más servicios.</p>
                            <button onClick={fetchTop20} className="btn btn-primary w-full" disabled={loading}>
                                Consultar
                            </button>
                        </div>
                    )}

                    {activeTab === 'earnings' && (
                        <div className="card">
                            <form onSubmit={fetchDriverEarnings} className="flex flex-col gap-4">
                                <label>ID Conductor</label>
                                <input value={driverId} onChange={e => setDriverId(e.target.value)} required />
                                <button type="submit" className="btn btn-primary" disabled={loading}>Consultar</button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'usage' && (
                        <div className="card">
                            <form onSubmit={fetchUsageStats} className="flex flex-col gap-4">
                                <label>Ciudad</label>
                                <input value={usageForm.ciudad} onChange={e => setUsageForm({ ...usageForm, ciudad: e.target.value })} required />
                                <label>Fecha Inicio</label>
                                <input type="date" value={usageForm.fechaInicio} onChange={e => setUsageForm({ ...usageForm, fechaInicio: e.target.value })} required />
                                <label>Fecha Fin</label>
                                <input type="date" value={usageForm.fechaFin} onChange={e => setUsageForm({ ...usageForm, fechaFin: e.target.value })} required />
                                <button type="submit" className="btn btn-primary" disabled={loading}>Consultar</button>
                            </form>
                        </div>
                    )}
                </div>

                <div className="md:col-span-2">
                    <div className="card min-h-[300px]">
                        <h2 className="text-xl mb-4">Resultados</h2>
                        {loading && <p>Cargando...</p>}
                        {!loading && !results && <p className="text-muted">Seleccione una opción y consulte.</p>}

                        {!loading && results && (
                            <div className="overflow-auto">
                                {/* Render table based on active tab if array */}
                                {Array.isArray(results) && results.length > 0 ? (
                                    <div className="mt-4">
                                        <table className="w-full text-left text-sm border-collapse">
                                            <thead>
                                                <tr className="border-b border-gray-700">
                                                    {Object.keys(results[0]).filter(k => k !== '_id').map(k => (
                                                        <th key={k} className="p-3 capitalize font-semibold text-gray-300">
                                                            {k.replace(/([A-Z])/g, ' $1').trim()}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {results.map((row, i) => (
                                                    <tr key={i} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                                                        {Object.entries(row).filter(([k]) => k !== '_id').map(([key, val], j) => (
                                                            <td key={j} className="p-3 text-gray-400">
                                                                {key === 'porcentaje'
                                                                    ? `${(val * 100).toFixed(1)}%`
                                                                    : (val === null ? 'N/A' : val)}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-muted mt-4">No se encontraron resultados.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Stats;
