window.onload = function () {
    const session = localStorage.getItem("session");

    if (session && window.location.pathname.includes("dashboard.html")) {
        usuarioActivo = JSON.parse(session);
        document.getElementById("welcome").innerText = "Bienvenido, " + usuarioActivo.name;

        if (usuarioActivo.rol === "admin") {
            document.querySelectorAll(".adminOnly").forEach(e => e.style.display = "");
        }
    }
};

function showSection(id) {
    document.querySelectorAll("#secConsultorios, #secReservas, #secStats")
        .forEach(sec => sec.style.display = "none");

    document.getElementById(id).style.display = "block";
}

// --- Manejo de pestañas Login / Registro ---
const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// Cambiar a Login
tabLogin.addEventListener("click", function () {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");

    loginForm.style.display = "block";
    registerForm.style.display = "none";
});

// Cambiar a Registro
tabRegister.addEventListener("click", function () {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");

    loginForm.style.display = "none";
    registerForm.style.display = "block";
});
