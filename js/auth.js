function registerUser() {
    const name = regName.value;
    const email = regEmail.value;
    const pass = regPass.value;

    usuarios.push({
        name,
        email,
        pass,
        rol: "paciente"
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro exitoso!");
}



function login() {
    const email = loginEmail.value;
    const pass = loginPass.value;

    const user = usuarios.find(u => u.email === email && u.pass === pass);

    if (!user) {
        alert("Credenciales incorrectas.");
        return;
    }

    usuarioActivo = user;
    localStorage.setItem("session", JSON.stringify(user));
    window.location.href = "dashboard.html";
}

function logout() {
    localStorage.removeItem("session");
    window.location.href = "index.html";
}
