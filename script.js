const tableBody = document.getElementById("journalTable");

function addTrade() {
    const trade = {
        date: date.value,
        session: session.value,
        instrument: instrument.value,
        setup: setup.value,
        entry: entry.value,
        sl: sl.value,
        target: target.value,
        lot: lot.value,
        risk: risk.value,
        rr: rr.value,
        mistakes: mistakes.value,
        emotion: emotion.value,
        pnl: pnl.value
    };

    if (!trade.date || !trade.instrument) {
        alert("Date and Instrument are required");
        return;
    }

    let trades = JSON.parse(localStorage.getItem("trades")) || [];
    trades.push(trade);
    localStorage.setItem("trades", JSON.stringify(trades));

    loadTable();
    clearForm();
}

function loadTable() {
    tableBody.innerHTML = "";
    const trades = JSON.parse(localStorage.getItem("trades")) || [];

    trades.forEach((t, index) => {
        // AUTO COUNT trades for same date
        const totalTradesForDay = trades.filter(x => x.date === t.date).length;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${t.date}</td>
            <td>${t.session}</td>
            <td>${t.instrument}</td>
            <td>${t.setup}</td>
            <td>${t.entry}</td>
            <td>${t.sl}</td>
            <td>${t.target}</td>
            <td>${t.lot}</td>
            <td>${t.risk}</td>
            <td>${totalTradesForDay}</td>
            <td>${t.rr}</td>
            <td>${t.mistakes}</td>
            <td>${t.emotion}</td>
            <td>${t.pnl}</td>
        `;
        tableBody.appendChild(row);
    });
}

function clearForm() {
    document.querySelectorAll(".form-card input").forEach(i => i.value = "");
}

loadTable();
