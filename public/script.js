// Función original para traer vuelos aleatorios/generales
// Función para traer vuelos generales
async function obtenerVuelos() {
    realizarPeticion('/api/vuelos');
}

// Función para buscar por código
async function buscarVuelo() {

    const codigo =
        document.getElementById('codigoVuelo')
            .value.trim();

    if (codigo === '') {
        alert('Por favor, ingresa un código');
        return;
    }

    realizarPeticion(
        `/api/vuelos?codigo=${codigo}`
    );
}

// Función centralizada para peticiones
async function realizarPeticion(url) {

    const contenedor =
        document.getElementById('resultados');

    contenedor.innerHTML =
        'Buscando información...';

    try {

        const respuesta =
            await fetch(url);

        const datos =
            await respuesta.json();

        console.log(datos);

        mostrarEnPantalla(
            datos,
            contenedor
        );

    }
    catch (error) {

        console.error(error);

        contenedor.innerHTML =
            'Error al obtener datos';
    }
}

// Función centralizada para dibujar el HTML
function mostrarEnPantalla(datos, contenedor) {
    contenedor.innerHTML = ''; // Limpiamos el mensaje de carga

    if (datos.data && datos.data.length > 0) {
        datos.data.forEach(vuelo => {
            const div = document.createElement('div');
            div.className = 'vuelo';

            div.innerHTML = `
    <h3>✈ ${vuelo.flight?.iata || 'N/A'}</h3>

    <strong>Aerolínea:</strong>
    ${vuelo.airline?.name || 'N/A'} <br><br>

    <strong>Origen:</strong>
    ${vuelo.departure?.airport || 'N/A'}<br>

    <strong>Terminal salida:</strong>
    ${vuelo.departure?.terminal || 'N/A'}<br>

    <strong>Gate salida:</strong>
    ${vuelo.departure?.gate || 'N/A'}<br>

    <strong>Horario programado salida:</strong>
    ${vuelo.departure?.scheduled
                    ? new Date(vuelo.departure.scheduled).toLocaleString()
                    : 'N/A'
                }<br>

    <strong>Horario estimado salida:</strong>
    ${vuelo.departure?.estimated
                    ? new Date(vuelo.departure.estimated).toLocaleString()
                    : 'N/A'
                }<br>

    <strong>Retraso:</strong>
    ${vuelo.departure?.delay || 0} min
    <hr>

    <strong>Destino:</strong>
    ${vuelo.arrival?.airport || 'N/A'}<br>

    <strong>Terminal llegada:</strong>
    ${vuelo.arrival?.terminal || 'N/A'}<br>

    <strong>Gate llegada:</strong>
    ${vuelo.arrival?.gate || 'N/A'}<br>

    <strong>Horario programado llegada:</strong>
    ${vuelo.arrival?.scheduled
                    ? new Date(vuelo.arrival.scheduled).toLocaleString()
                    : 'N/A'
                }<br>

    <strong>Horario estimado llegada:</strong>
    ${vuelo.arrival?.estimated
                    ? new Date(vuelo.arrival.estimated).toLocaleString()
                    : 'N/A'
                }<br>

    <strong>Estado:</strong>
    ${vuelo.flight_status || 'N/A'}
    <hr>

    <strong>Altitud:</strong>
    ${vuelo.live?.altitude || 'N/A'} m<br>

    <strong>Velocidad:</strong>
    ${vuelo.live?.speed_horizontal || 'N/A'} km/h<br>

    <strong>Latitud:</strong>
    ${vuelo.live?.latitude || 'N/A'}<br>

    <strong>Longitud:</strong>
    ${vuelo.live?.longitude || 'N/A'}<br>

    <strong>Dirección:</strong>
    ${vuelo.live?.direction || 'N/A'}°
`;

            contenedor.appendChild(div);
        });
    } else {
        contenedor.innerHTML = 'No se encontraron resultados para esta búsqueda.';
    }
}

document.getElementById("codigoVuelo")
    .addEventListener("keypress", function (e) {

        if (e.key === "Enter") {
            buscarVuelo();
        }

    });