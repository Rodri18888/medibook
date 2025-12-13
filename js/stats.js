function moda(arr) {
    if (arr.length === 0) return "N/A";

    const conteo = {};

    arr.forEach(valor => {
        conteo[valor] = (conteo[valor] || 0) + 1;
    });

    let max = 0;
    let resultado = "N/A";

    for (let clave in conteo) {
        if (conteo[clave] > max) {
            max = conteo[clave];
            resultado = clave;
        }
    }

    return resultado;
}

function generarEstadisticas() {
    if (!document.getElementById("statEsp")) return;
    if (reservas.length === 0) {
        statEsp.innerText = "Sin datos";
        statHora.innerText = "Sin datos";
        statCons.innerText = "Sin datos";
        return;
    }

    const especialidades = reservas.map(r => r.especialidad);
    const horas = reservas.map(r => r.hora.split("T")[1].substring(0,5));
    const consultorios = reservas.map(r => r.consultorio);

    statEsp.innerText = moda(especialidades);
    statHora.innerText = moda(horas);
    statCons.innerText = moda(consultorios);
}

