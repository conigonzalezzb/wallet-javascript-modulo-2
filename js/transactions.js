let list = document.getElementById("transactionList");
let transactions = JSON.parse(localStorage.getItem("transactions"));

transactions.forEach(t => {
    let li = document.createElement("li");
    li.className = "list-group-item";
    li.innerText = `${t.date} - ${t.type}: $${t.amount}`;
    list.appendChild(li);
});
