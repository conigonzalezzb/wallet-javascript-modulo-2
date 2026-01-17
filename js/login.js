document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    // Credenciales de prueba
    if (username === "admin" && password === "1234") {
        message.innerHTML = "<div class='alert alert-success'>Acceso correcto</div>";
        setTimeout(() => {
            window.location.href = "menu.html";
        }, 800);
    } else {
        message.innerHTML = "<div class='alert alert-danger'>Usuario o contraseña incorrectos</div>";
    }
});
