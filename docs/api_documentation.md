# Documentación de API - AlpesCap

Esta documentación detalla los endpoints RESTful para la aplicación AlpesCap, basada en los requerimientos funcionales y guías de prueba proporcionadas.

**Base URL**: `http://localhost:8080`

## 1. Gestión de Usuarios (RF1, RF2)

### Registrar Usuario de Servicios (RF1)
Registra un nuevo usuario pasajero/cliente.

- **URL**: `/usuarios`
- **Método**: `POST`
- **Cuerpo (JSON)**:
  ```json
  {
    "nombre": "Juan Perez",
    "email": "juan@example.com",
    "celular": "3001234567",
    "cedula": "1234567890",
    "tarjetaCredito": {
      "numero": "4111222233334444",
      "nombre": "JUAN PEREZ",
      "vencimiento": "12/25",
      "cvv": "123"
    }
  }
  ```
- **Respuesta Exitosa**: `201 Created` - Retorna el usuario creado con su `_id`.

### Registrar Conductor (RF2)
Registra un nuevo conductor.

- **URL**: `/conductores`
- **Método**: `POST`
- **Cuerpo (JSON)**:
  ```json
  {
    "nombre": "Maria Rodriguez",
    "email": "maria@example.com",
    "celular": "3109876543",
    "cedula": "0987654321"
  }
  ```
- **Respuesta Exitosa**: `201 Created` - Retorna el conductor creado con su `_id`.

---

## 2. Gestión de Vehículos y Disponibilidad (RF3, RF4, RF5)

### Registrar Vehículo (RF3)
Asocia un vehículo a un conductor existente.

- **URL**: `/conductores/{conductorId}/vehiculos`
- **Método**: `POST`
- **Cuerpo (JSON)**:
  ```json
  {
    "tipo": "CARRO", // CARRO, CAMIONETA, MOTOCICLETA
    "marca": "Chevrolet",
    "modelo": "2020",
    "color": "Rojo",
    "placa": "ABC123",
    "ciudadPlaca": "Bogotá",
    "capacidad": 4
  }
  ```

### Registrar/Modificar Disponibilidad (RF4, RF5)
Define o actualiza los horarios de trabajo de un conductor y su vehículo.

- **URL**: `/conductores/{conductorId}/disponibilidad`
- **Método**: `POST` (o `PUT` para modificar)
- **Cuerpo (JSON)**:
  ```json
  {
    "vehiculoPlaca": "ABC123",
    "serviciosHabilitados": ["PASAJEROS", "DOMICILIO"], // PASAJEROS, DOMICILIO, MERCANCIAS
    "horarios": [
      {
        "dia": "LUNES",
        "horaInicio": "08:00",
        "horaFin": "17:00"
      }
    ]
  }
  ```

---

## 3. Servicios (RF6, RF7)

### Solicitar Servicio (RF6)
Un usuario solicita un servicio.

- **URL**: `/servicios/solicitar`
- **Método**: `POST`
- **Cuerpo (JSON)**:
  ```json
  {
    "usuarioId": "654321...",
    "tipoServicio": "PASAJEROS", // PASAJEROS, DOMICILIO, MERCANCIAS
    "origen": {
      "direccion": "Calle 100 # 15-20",
      "ciudad": "Bogotá",
      "coordenadas": { "lat": 4.6, "lng": -74.0 }
    },
    "destinos": [
      {
        "direccion": "Carrera 7 # 32-10",
        "ciudad": "Bogotá",
        "coordenadas": { "lat": 4.7, "lng": -74.1 }
      }
    ]
  }
  ```
- **Respuesta**: Retorna info del servicio y el conductor asignado.

### Finalizar Servicio (RF7)
Registra la finalización del viaje y guarda el histórico.

- **URL**: `/servicios/finalizar`
- **Método**: `POST`
- **Cuerpo (JSON)**:
  ```json
  {
    "servicioId": "serv123...",
    "calificacionUsuario": 5, // Opcional en este paso
    "comentarioUsuario": "Excelente servicio"
  }
  ```

---

## 4. Consultas y Estadísticas (RFC1, RFC2, RFC3, RFC4)

### Histórico de Usuario (RFC1)
- **URL**: `/servicios/usuario/{usuarioId}`
- **Método**: `GET`

### Top 20 Conductores (RFC2)
- **URL**: `/conductores/top-20`
- **Método**: `GET`

### Dinero Obtenido por Conductor (Guía RFC3)
- **URL**: `/servicios/rfc3/conductor/{conductorId}`
- **Método**: `GET`
- **Respuesta**:
  ```json
  [
    { "vehiculoPlaca": "ABC001", "tipoServicio": "PASAJEROS", "totalGanado": 150000.0 }
  ]
  ```

### Estadísticas de Uso (Guía RFC4 / Lista RFC3)
- **URL**: `/servicios/rfc4/estadisticas`
- **Método**: `GET`
- **Parámetros**: `ciudad`, `fechaInicio` (YYYY-MM-DD), `fechaFin` (YYYY-MM-DD)
- **Ejemplo**: `/servicios/rfc4/estadisticas?ciudad=Bogotá&fechaInicio=2023-01-01&fechaFin=2023-12-31`
- **Respuesta**:
  ```json
  [
    { "tipoServicio": "PASAJEROS", "nivel": "Estandar", "cantidad": 150, "porcentaje": 60.0 }
  ]
  ```
