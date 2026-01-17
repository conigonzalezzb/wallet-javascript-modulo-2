// Inicializar saldo
if (!localStorage.getItem("saldo")) {
    localStorage.setItem("saldo", 100000);
    localStorage.setItem("transactions", JSON.stringify([]));
}

function updateSaldo() {
    document.getElementById("saldo").innerText = 
        "$" + Number(localStorage.getItem("saldo")).toLocaleString();
}

if (document.getElementById("saldo")) {
    updateSaldo();
}

function deposit() {
    let amount = Number(document.getElementById("amount").value);
    let saldo = Number(localStorage.getItem("saldo"));

    saldo += amount;
    localStorage.setItem("saldo", saldo);

    saveTransaction("Depósito", amount);
    alert("Depósito realizado");
    window.location.href = "menu.html";
}

function sendMoney() {
    let amount = Number(document.getElementById("sendAmount").value);
    let saldo = Number(localStorage.getItem("saldo"));

    if (amount > saldo) {
        alert("Saldo insuficiente");
        return;
    }

    saldo -= amount;
    localStorage.setItem("saldo", saldo);

    saveTransaction("Envío", amount);
    alert("Dinero enviado");
    window.location.href = "menu.html";
}

function saveTransaction(type, amount) {
    let transactions = JSON.parse(localStorage.getItem("transactions"));
    transactions.push({
        type,
        amount,
        date: new Date().toLocaleString()
    });
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function logout() {
    window.location.href = "login.html";
}
