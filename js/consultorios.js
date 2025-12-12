function addConsultorio() {
    consultorios.push({
        nombre: newConsName.value,
        especialidad: newConsEsp.value
    });

    newConsName.value = "";
    newConsEsp.value = "";

    listarConsultorios();
}

function listarConsultorios() {
    listaConsultorios.innerHTML = "";
    consultorios.forEach(c => {
        listaConsultorios.innerHTML += `<li class="list-group-item">${c.nombre} — ${c.especialidad}</li>`;
    });

    cargarEspecialidades();
}
