let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
    { name: "Admin", email: "admin@medibook.com", pass: "123", rol: "admin" }
];

let consultorios = JSON.parse(localStorage.getItem("consultorios")) || [];

let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

let usuarioActivo = null;
