window.onload = function () {
    const session = localStorage.getItem("session");

    if (session && window.location.pathname.includes("dashboard.html")) {
        usuarioActivo = JSON.parse(session);

        document.getElementById("welcome").innerText =
            "Bienvenido, " + usuarioActivo.name;

        if (usuarioActivo.rol === "admin") {
            document.querySelectorAll(".adminOnly")
                .forEach(e => e.style.display = "inline-block");
        }
    }

    if (window.location.pathname.includes("index.html")) {

        const tabLogin = document.getElementById("tabLogin");
        const tabRegister = document.getElementById("tabRegister");
        const loginForm = document.getElementById("loginForm");
        const registerForm = document.getElementById("registerForm");

        tabLogin.addEventListener("click", function () {
            tabLogin.classList.add("active");
            tabRegister.classList.remove("active");

            loginForm.style.display = "block";
            registerForm.style.display = "none";
        });

        tabRegister.addEventListener("click", function () {
            tabRegister.classList.add("active");
            tabLogin.classList.remove("active");

            loginForm.style.display = "none";
            registerForm.style.display = "block";
        });
    }
};

function showSection(id) {
    document.querySelectorAll("#secConsultorios, #secReservas, #secStats")
        .forEach(sec => sec.style.display = "none");

    document.getElementById(id).style.display = "block";

    if (id === "secReservas") {
        cargarEspecialidades();
        mostrarReservas();
    }

    if (id === "secStats") {
        generarEstadisticas(); 
    }
}

