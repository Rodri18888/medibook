function cargarEspecialidades() {
    const especialidades = [...new Set(consultorios.map(c => c.especialidad))];

    espSelect.innerHTML = especialidades.map(e => `<option>${e}</option>`).join("");
    cargarConsultorios();
}

function cargarConsultorios() {
    const esp = espSelect.value;
    const filtrados = consultorios.filter(c => c.especialidad === esp);

    consSelect.innerHTML = filtrados.map(c => `<option>${c.nombre}</option>`).join("");
}

function reservar() {
    const consultorio = consSelect.value;
    const fecha = fechaReserva.value;

    const ocupado = reservas.some(r => r.consultorio === consultorio && r.hora === fecha);
    if (ocupado) return alert("Ese horario ya está reservado.");

    reservas.push({
        paciente: usuarioActivo.email,
        consultorio,
        especialidad: espSelect.value,
        hora: fecha
    });

    alert("Cita reservada.");
    mostrarReservas();
    generarEstadisticas();
}

function mostrarReservas() {
    const mis = reservas.filter(r => r.paciente === usuarioActivo.email);
    listaReservas.innerHTML = mis.map(r =>
        `<li class="list-group-item">${r.consultorio} — ${r.hora}</li>`
    ).join("");
}
