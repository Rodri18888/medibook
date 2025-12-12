function moda(arr) {
    return arr.sort((a,b) =>
        arr.filter(x => x === a).length - arr.filter(x => x === b).length
    ).pop();
}

function generarEstadisticas() {
    if (reservas.length === 0) return;

    statEsp.innerText = moda(reservas.map(r => r.especialidad));
    statHora.innerText = moda(reservas.map(r => r.hora.split("T")[1].substring(0,5)));
    statCons.innerText = moda(reservas.map(r => r.consultorio));
}
