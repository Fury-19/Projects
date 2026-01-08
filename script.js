let income = 0, expense = 0, balance = 0;

const descInput = document.getElementById('text');
const amtInput = document.getElementById('amount');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const balanceEl = document.getElementById('balance');
const historyList = document.getElementById('list');

document.querySelector('#form').addEventListener('submit', function(event) {
    event.preventDefault();

    let desc = descInput.value.trim();
    let amt = parseFloat(amtInput.value);

    if (desc === '') {
        alert("Description can't be empty!!");
        clearEntries();
        return;
    }
    if (isNaN(amt)) {
        alert("Please Enter valid Amount!!");
        clearEntries();
        return;
    }

    updHistory(desc, amt);
    updData();
    clearEntries();
});

function updHistory(desc, amt) {
    if (amt < 0) {
        historyList.innerHTML += `<li class="minus">₹${Math.abs(amt).toFixed(2)} was debited for -> ${desc}</li>`;
        expense += Math.abs(amt);
    } else {
        historyList.innerHTML += `<li class="plus">₹${amt.toFixed(2)} was credited for -> ${desc}</li>`;
        income += amt;
    }
}

function updData() {
    incomeEl.innerText = `₹${income.toFixed(2)}`;
    expenseEl.innerText = `₹${expense.toFixed(2)}`;
    balance = income - expense;
    balanceEl.innerText = (balance < 0 ? '-₹' : '₹') + Math.abs(balance).toFixed(2);
}

function clearEntries() {
    descInput.value = '';
    amtInput.value = '';
}