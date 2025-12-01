import React, { useState } from 'react';
import client from '../api/client';

const ServiceRequest = () => {
    const [userId, setUserId] = useState('');
    const [serviceType, setServiceType] = useState('PASAJEROS');
    const [origin, setOrigin] = useState({ direccion: '', ciudad: '', lat: 4.6, lng: -74.0 });
    const [destinations, setDestinations] = useState([{ direccion: '', ciudad: '', lat: 4.7, lng: -74.1 }]);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const KNOWN_LOCATIONS = [
        { name: 'Universidad de los Andes', direccion: 'Cra 1 #18A-12', ciudad: 'Bogotá', lat: 4.6014, lng: -74.0661 },
        { name: 'Centro Comercial Andino', direccion: 'Cra 11 #82-71', ciudad: 'Bogotá', lat: 4.6668, lng: -74.0526 },
        { name: 'Parque de la 93', direccion: 'Cl. 93A #13-25', ciudad: 'Bogotá', lat: 4.6767, lng: -74.0482 },
        { name: 'Aeropuerto El Dorado', direccion: 'Av. El Dorado #103-9', ciudad: 'Bogotá', lat: 4.7011, lng: -74.1469 },
        { name: 'Plaza de Bolívar', direccion: 'Cra. 7 #11-10', ciudad: 'Bogotá', lat: 4.5981, lng: -74.0758 }
    ];

    const setLocation = (loc, type) => {
        if (type === 'origin') {
            setOrigin({ direccion: loc.direccion, ciudad: loc.ciudad, lat: loc.lat, lng: loc.lng });
        } else {
            const newDest = [...destinations];
            if (newDest.length === 0) {
                newDest.push({ direccion: loc.direccion, ciudad: loc.ciudad, lat: loc.lat, lng: loc.lng });
            } else {
                newDest[0] = { ...newDest[0], direccion: loc.direccion, ciudad: loc.ciudad, lat: loc.lat, lng: loc.lng };
            }
            setDestinations(newDest);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const payload = {
            usuarioServicioId: userId,
            tipoServicio: serviceType,
            ubicacionSalida: {
                direccion: origin.direccion,
                ciudad: origin.ciudad,
                latitud: parseFloat(origin.lat),
                longitud: parseFloat(origin.lng)
            },
            ubicacionesDestino: destinations.map(d => ({
                direccion: d.direccion,
                ciudad: d.ciudad,
                latitud: parseFloat(d.lat),
                longitud: parseFloat(d.lng)
            }))
        };

        try {
            const res = await client.post('/servicios/solicitar', payload);
            setResult(res.data);
        } catch (error) {
            console.error(error);
            alert(`Error al solicitar servicio: ${error.response?.data || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const addDestination = () => {
        setDestinations([...destinations, { direccion: '', ciudad: '', lat: 0, lng: 0 }]);
    };

    const updateDestination = (index, field, value) => {
        const newDest = [...destinations];
        newDest[index][field] = value;
        setDestinations(newDest);
    };

    return (
        <div className="container p-8">
            <h1 className="text-2xl mb-6">Solicitar Servicio</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="card">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm mb-1">ID Usuario</label>
                            <input value={userId} onChange={e => setUserId(e.target.value)} required placeholder="ID del Usuario" />
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Tipo de Servicio</label>
                            <select value={serviceType} onChange={e => setServiceType(e.target.value)}>
                                <option value="PASAJEROS">Transporte de Pasajeros</option>
                                <option value="DOMICILIO">Entrega de Comida</option>
                                <option value="MERCANCIAS">Transporte de Mercancías</option>
                            </select>
                        </div>

                        <div className="border-t border-gray-700 pt-4">
                            <h3 className="text-lg mb-2">Origen</h3>
                            <input className="mb-2 w-full" placeholder="Dirección" value={origin.direccion} onChange={e => setOrigin({ ...origin, direccion: e.target.value })} required />
                            <input className="mb-2 w-full" placeholder="Ciudad" value={origin.ciudad} onChange={e => setOrigin({ ...origin, ciudad: e.target.value })} required />
                            <div className="flex gap-2">
                                <input type="number" step="any" placeholder="Lat" value={origin.lat} onChange={e => setOrigin({ ...origin, lat: e.target.value })} required />
                                <input type="number" step="any" placeholder="Lng" value={origin.lng} onChange={e => setOrigin({ ...origin, lng: e.target.value })} required />
                            </div>
                        </div>

                        <div className="border-t border-gray-700 pt-4">
                            <h3 className="text-lg mb-2">Destino(s)</h3>
                            {destinations.map((d, i) => (
                                <div key={i} className="mb-4 p-2 border border-gray-700 rounded">
                                    <input className="mb-2 w-full" placeholder="Dirección" value={d.direccion} onChange={e => updateDestination(i, 'direccion', e.target.value)} required />
                                    <input className="mb-2 w-full" placeholder="Ciudad" value={d.ciudad} onChange={e => updateDestination(i, 'ciudad', e.target.value)} required />
                                    <div className="flex gap-2">
                                        <input type="number" step="any" placeholder="Lat" value={d.lat} onChange={e => updateDestination(i, 'lat', e.target.value)} required />
                                        <input type="number" step="any" placeholder="Lng" value={d.lng} onChange={e => updateDestination(i, 'lng', e.target.value)} required />
                                    </div>
                                </div>
                            ))}
                            <button type="button" onClick={addDestination} className="btn-ghost text-sm">+ Agregar Destino</button>
                        </div>

                        <button type="submit" className="btn btn-primary mt-4" disabled={loading}>
                            {loading ? 'Buscando Conductor...' : 'Solicitar Servicio'}
                        </button>
                    </form>
                </div>

            </div>

            <div>
                <div className="card mb-8">
                    <h3 className="text-lg mb-4">Ubicaciones de Prueba</h3>
                    <div className="flex flex-col gap-2">
                        {KNOWN_LOCATIONS.map((loc, i) => (
                            <div key={i} className="flex justify-between items-center p-2 border border-gray-700 rounded hover:bg-gray-800">
                                <span className="text-sm">{loc.name}</span>
                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setLocation(loc, 'origin')} className="text-xs btn-ghost text-blue-400">
                                        Poner en Origen
                                    </button>
                                    <button type="button" onClick={() => setLocation(loc, 'dest')} className="text-xs btn-ghost text-green-400">
                                        Poner en Destino
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {result && (
                    <div className="card bg-green-900 border-green-700">
                        <h2 className="text-xl mb-4 text-green-300 flex items-center gap-2">
                            <span className="text-2xl">✓</span> ¡Conductor Asignado!
                        </h2>

                        <div className="grid gap-4 text-sm">
                            <div className="p-3 bg-black bg-opacity-30 rounded border border-green-800">
                                <p className="text-green-200 text-xs uppercase tracking-wider mb-1">Conductor</p>
                                <p className="font-bold text-lg">{result.conductorId}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-black bg-opacity-30 rounded border border-green-800">
                                    <p className="text-green-200 text-xs uppercase tracking-wider mb-1">Vehículo</p>
                                    <p className="font-bold">{result.vehiculoPlaca}</p>
                                </div>
                                <div className="p-3 bg-black bg-opacity-30 rounded border border-green-800">
                                    <p className="text-green-200 text-xs uppercase tracking-wider mb-1">Costo Total</p>
                                    <p className="font-bold text-xl">${result.costoTotal?.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="p-3 bg-black bg-opacity-30 rounded border border-green-800">
                                <p className="text-green-200 text-xs uppercase tracking-wider mb-1">Detalles del Viaje</p>
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    <div>
                                        <p className="text-muted text-xs">Distancia</p>
                                        <p>{result.longitudTrayecto} km</p>
                                    </div>
                                    <div>
                                        <p className="text-muted text-xs">Estado</p>
                                        <span className="badge bg-green-700 text-white">{result.estado}</span>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-muted text-xs">Origen</p>
                                        <p className="truncate">{result.ubicacionSalida?.direccion}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

    );
};

export default ServiceRequest;
