const STORAGE_KEY = "reservas_de_mesas";
const TOTAL_MESAS = 12;

// IMPORTANTE:
// crea una carpeta llamada img y mete ahi la imagen mesas.png
const tableimages = "./img/mesas.png";

function cargarReservas(){

    const s = localStorage.getItem(STORAGE_KEY);

    if(!s) return [];

    try{
        return JSON.parse(s);
    }
    catch(e){
        return [];
    }
}

function guardarReserva(list){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

let reservas = cargarReservas();

function idcorto(){
    return Date.now().toString(36).slice(-6);
}

function formatearfechahora(iso){
    return new Date(iso).toLocaleString('es-ES');
}

function rendermesas(){

    const cont = document.getElementById('tables');

    cont.innerHTML = '';

    for(let i = 1; i <= TOTAL_MESAS; i++){

        const card = document.createElement('div');

        card.className = 'tablecard';

        const ahora = Date.now();

        const proxima = reservas
            .filter(r =>
                r.table === i &&
                new Date(r.datetime).getTime() >= ahora &&
                r.status !== 'cancelada'
            )
            .sort((a,b) => new Date(a.datetime) - new Date(b.datetime))[0];

        card.innerHTML = `
            <img src="imagenes2/mesas.webp" alt="mesa ${i}">
            <div class="tablename">Mesa ${i}</div>
            <div class="tabledesc">
                ${proxima ? formatearfechahora(proxima.datetime) : 'Libre'}
            </div>

            <button class="btn table-btn" data-table="${i}">
                ${proxima ? 'Liberar' : 'Reservar'}
            </button>
        `;

        cont.appendChild(card);
    }
}

document.addEventListener('DOMContentLoaded', () => {

    rendermesas();

    document.getElementById('formReservation')
        .addEventListener('submit', (ev) => {

            ev.preventDefault();

            const name = document.getElementById('name').value.trim();
            const contact = document.getElementById('contact').value.trim();
            const datetime = document.getElementById('datetime').value;
            const table = parseInt(document.getElementById('table').value);

            if(!name || !datetime){
                alert('Completa todos los campos');
                return;
            }

            reservas.push({
                id: idcorto(),
                name,
                contact,
                datetime,
                table,
                status: 'reservada'
            });

            guardarReserva(reservas);

            rendermesas();

            document.getElementById('formReservation').reset();

            alert('Reserva guardada');
        });

});