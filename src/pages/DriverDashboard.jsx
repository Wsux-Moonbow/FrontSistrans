import React, { useState, useEffect } from 'react';
import client from '../api/client';

const DriverDashboard = () => {
    const [driverId, setDriverId] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [vehicles, setVehicles] = useState([]);
    const [activeTab, setActiveTab] = useState('vehicles'); // vehicles, availability

    // Vehicle Form State
    const [vehicleForm, setVehicleForm] = useState({
        tipo: 'carro', marca: '', modelo: '', color: '', placa: '', ciudadPlaca: '', capacidad: 4
    });

    // Availability Form State
    const [availForm, setAvailForm] = useState({
        vehiculoPlaca: '',
        serviciosHabilitados: [],
        horarios: [{ dia: 'LUNES', horaInicio: '08:00', horaFin: '17:00' }]
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (driverId) {
            setIsLoggedIn(true);
            fetchVehicles();
        }
    };

    const fetchVehicles = async () => {
        try {
            const res = await client.get(`/vehiculos/conductor/${driverId}`);
            setVehicles(res.data);
        } catch (error) {
            console.error("Error fetching vehicles:", error);
        }
    };

    const handleAddVehicle = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                placa: vehicleForm.placa,
                modelo: vehicleForm.modelo,
                capacidadPasajeros: parseInt(vehicleForm.capacidad),
                conductorId: driverId,
                tipo: vehicleForm.tipo,
                marca: vehicleForm.marca,
                color: vehicleForm.color,
                ciudadExpedicion: vehicleForm.ciudadPlaca,
                disponibilidades: [],
                estadoDisponibilidad: "DISPONIBLE"
            };
            await client.post('/vehiculos/new', payload);
            alert('Vehículo registrado!');
            fetchVehicles(); // Refresh list
            setVehicleForm({ tipo: 'carro', marca: '', modelo: '', color: '', placa: '', ciudadPlaca: '', capacidad: 4 });
        } catch (error) {
            console.error(error);
            alert(`Error al registrar vehículo: ${error.response?.data || error.message}`);
        }
    };

    const handleUpdateAvailability = async (e) => {
        e.preventDefault();
        try {
            // We need to send one request per availability added, or change the UI to add one by one.
            // The controller expects ONE Disponibilidad object at /vehiculos/{placa}/disponibilidad/add
            // But the UI allows adding multiple horizons.
            // For now, let's iterate and send them.

            for (const horario of availForm.horarios) {
                for (const servicio of availForm.serviciosHabilitados) {
                    const payload = {
                        dia: horario.dia,
                        horaInicio: horario.horaInicio,
                        horaFin: horario.horaFin,
                        tipoServicio: servicio
                    };
                    await client.post(`/vehiculos/${availForm.vehiculoPlaca}/disponibilidad/add`, payload);
                }
            }
            alert('Disponibilidad actualizada!');
        } catch (error) {
            console.error(error);
            alert(`Error al actualizar disponibilidad: ${error.response?.data || error.message}`);
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="container p-8 flex justify-center">
                <div className="card" style={{ width: '400px' }}>
                    <h1 className="text-xl mb-4 text-center">Acceso Conductor</h1>
                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                        <input placeholder="ID del Conductor" value={driverId} onChange={e => setDriverId(e.target.value)} required />
                        <button type="submit" className="btn btn-primary">Ingresar</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="container p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl">Panel de Conductor</h1>
                <button onClick={() => setIsLoggedIn(false)} className="btn btn-secondary text-sm">Salir</button>
            </div>

            <div className="tab-group">
                <button
                    className={`tab-button ${activeTab === 'vehicles' ? 'active' : ''}`}
                    onClick={() => setActiveTab('vehicles')}
                >
                    Mis Vehículos
                </button>
                <button
                    className={`tab-button ${activeTab === 'availability' ? 'active' : ''}`}
                    onClick={() => setActiveTab('availability')}
                >
                    Disponibilidad
                </button>
            </div>

            {activeTab === 'vehicles' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="card">
                        <h2 className="text-xl mb-4">Registrar Nuevo Vehículo</h2>
                        <form onSubmit={handleAddVehicle} className="flex flex-col gap-4">
                            <select name="tipo" value={vehicleForm.tipo} onChange={e => setVehicleForm({ ...vehicleForm, tipo: e.target.value })}>
                                <option value="carro">Carro</option>
                                <option value="camioneta">Camioneta</option>
                                <option value="motocicleta">Motocicleta</option>
                            </select>
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Marca" value={vehicleForm.marca} onChange={e => setVehicleForm({ ...vehicleForm, marca: e.target.value })} required />
                                <input placeholder="Modelo" value={vehicleForm.modelo} onChange={e => setVehicleForm({ ...vehicleForm, modelo: e.target.value })} required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Color" value={vehicleForm.color} onChange={e => setVehicleForm({ ...vehicleForm, color: e.target.value })} required />
                                <input placeholder="Placa" value={vehicleForm.placa} onChange={e => setVehicleForm({ ...vehicleForm, placa: e.target.value })} required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Ciudad Placa" value={vehicleForm.ciudadPlaca} onChange={e => setVehicleForm({ ...vehicleForm, ciudadPlaca: e.target.value })} required />
                                <input type="number" placeholder="Capacidad" value={vehicleForm.capacidad} onChange={e => setVehicleForm({ ...vehicleForm, capacidad: parseInt(e.target.value) })} required />
                            </div>
                            <button type="submit" className="btn btn-primary mt-2">Registrar Vehículo</button>
                        </form>
                    </div>

                    <div>
                        <h2 className="text-xl mb-4">Vehículos Registrados</h2>
                        {vehicles.length === 0 ? <p className="text-muted">No hay vehículos registrados.</p> : (
                            <ul className="flex flex-col gap-2">
                                {vehicles.map((v, i) => (
                                    <li key={i} className="card p-4 flex justify-between">
                                        <span>{v.marca} {v.modelo} ({v.placa})</span>
                                        <span className="text-sm text-muted">{v.nivel || v.tipo}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'availability' && (
                <div className="card" style={{ maxWidth: '800px' }}>
                    <h2 className="text-xl mb-4">Gestionar Disponibilidad</h2>

                    {vehicles.length === 0 ? (
                        <p className="text-yellow-400">Primero debes registrar un vehículo.</p>
                    ) : (
                        <>
                            <form onSubmit={handleUpdateAvailability} className="flex flex-col gap-4 mb-8">
                                <div>
                                    <label className="block mb-2 text-sm">Seleccionar Vehículo</label>
                                    <select
                                        className="w-full p-2 bg-black border border-gray-700 rounded text-white"
                                        value={availForm.vehiculoPlaca}
                                        onChange={e => setAvailForm({ ...availForm, vehiculoPlaca: e.target.value })}
                                        required
                                    >
                                        <option value="">-- Selecciona un vehículo --</option>
                                        {vehicles.map(v => (
                                            <option key={v.placa} value={v.placa}>
                                                {v.marca} {v.modelo} - {v.placa}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block mb-2 text-sm">Servicios Habilitados</label>
                                    <div className="flex gap-4">
                                        {['PASAJEROS', 'DOMICILIO', 'MERCANCIAS'].map(s => (
                                            <label key={s} className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={availForm.serviciosHabilitados.includes(s)}
                                                    onChange={e => {
                                                        const newServices = e.target.checked
                                                            ? [...availForm.serviciosHabilitados, s]
                                                            : availForm.serviciosHabilitados.filter(x => x !== s);
                                                        setAvailForm({ ...availForm, serviciosHabilitados: newServices });
                                                    }}
                                                />
                                                {s}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block mb-2 text-sm">Horarios</label>
                                    {availForm.horarios.map((h, i) => (
                                        <div key={i} className="flex gap-2 mb-2">
                                            <select value={h.dia} onChange={e => {
                                                const newH = [...availForm.horarios];
                                                newH[i].dia = e.target.value;
                                                setAvailForm({ ...availForm, horarios: newH });
                                            }}>
                                                {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <input type="time" value={h.horaInicio} onChange={e => {
                                                const newH = [...availForm.horarios];
                                                newH[i].horaInicio = e.target.value;
                                                setAvailForm({ ...availForm, horarios: newH });
                                            }} />
                                            <input type="time" value={h.horaFin} onChange={e => {
                                                const newH = [...availForm.horarios];
                                                newH[i].horaFin = e.target.value;
                                                setAvailForm({ ...availForm, horarios: newH });
                                            }} />
                                        </div>
                                    ))}
                                    <button type="button" className="btn-ghost text-sm" onClick={() => setAvailForm({ ...availForm, horarios: [...availForm.horarios, { dia: 'Lunes', horaInicio: '08:00', horaFin: '17:00' }] })}>
                                        + Agregar Horario
                                    </button>
                                </div>

                                <button type="submit" className="btn btn-primary mt-4">Actualizar Disponibilidad</button>
                            </form>

                            {/* Display Existing Availabilities */}
                            {availForm.vehiculoPlaca && (
                                <div className="border-t border-gray-700 pt-6">
                                    <h3 className="text-lg mb-4 text-blue-300">Disponibilidad Actual ({availForm.vehiculoPlaca})</h3>
                                    {(() => {
                                        const selectedVehicle = vehicles.find(v => v.placa === availForm.vehiculoPlaca);
                                        const disponibilidades = selectedVehicle?.disponibilidades || [];

                                        if (disponibilidades.length === 0) {
                                            return <p className="text-muted text-sm">No hay horarios configurados para este vehículo.</p>;
                                        }

                                        return (
                                            <div className="grid gap-2">
                                                {disponibilidades.map((d, idx) => (
                                                    <div key={idx} className="p-3 bg-gray-800 rounded flex justify-between items-center">
                                                        <div>
                                                            <span className="font-bold text-white block">{d.dia}</span>
                                                            <span className="text-sm text-gray-400">{d.horaInicio} - {d.horaFin}</span>
                                                        </div>
                                                        <span className="badge bg-blue-900 text-blue-200 text-xs">{d.tipoServicio}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })()}
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default DriverDashboard;
