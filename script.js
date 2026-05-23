/* =========================
   GREEN ODDS SYSTEM (FULL)
   ========================= */

/* ------------------------- 1. ADD TICKET (ADMIN)
-------------------------- */
function addTicket() {
let ticket = {
    id: Date.now(),
    title: title,
    details: details,
    price: 1000,
    unlocked: false
};
    if (title === "" || details === "") {
        alert("Fill all fields");
        return;
    }

    let ticket = {
        id: Date.now(),
        title: title,
        details: details,
        unlocked: false
    };

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    displayTickets();
    loadUserTickets();

    alert("Ticket added successfully ✅");
}


/* -------------------------
   2. SHOW ADMIN TICKETS
-------------------------- */
function displayTickets() {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    let container = document.getElementById("ticketList");

    if (!container) return;

    container.innerHTML = "";

    tickets.forEach((t, index) => {
        container.innerHTML += `
            <div class="ticket">
                <h3>${t.title}</h3>
                <p>${t.details}</p>

                <button onclick="deleteTicket(${index})" style="background:red; color:white;">
                    Delete
                </button>
            </div>
        `;
    });
}


/* -------------------------
   3. DELETE TICKET (ADMIN)
-------------------------- */
function deleteTicket(index) {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    tickets.splice(index, 1);

    localStorage.setItem("tickets", JSON.stringify(tickets));

    displayTickets();
    loadUserTickets();
}


/* -------------------------
   4. SHOW USER TICKETS
-------------------------- */
function loadUserTickets() {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    let container = document.getElementById("userTickets");

    if (!container) return;

    container.innerHTML = "";

    if (tickets.length === 0) {
        container.innerHTML = "<p>No tickets available yet.</p>";
        return;
    }

    tickets.forEach(t => {
        container.innerHTML += `
            <div class="ticket">
                <h3>${t.title}</h3>

                <p>
                    ${t.unlocked ? t.details : "🔒 Locked Ticket"}
                </p>
function unlockTicket(id, price) {
    let confirmPay = confirm("Pay UGX " + price + " to unlock this ticket?");

    if (!confirmPay) return;

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    tickets = tickets.map(t => {
        if (t.id === id) {
            t.unlocked = true;
        }
        return t;
    });

    localStorage.setItem("tickets", JSON.stringify(tickets));

    loadUserTickets();

    alert("Payment successful (simulation) ✅ Ticket unlocked");
}
            </div>
        `;
    });
}


/* -------------------------
   5. UNLOCK SINGLE TICKET
-------------------------- */
function unlockTicket(id) {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    tickets = tickets.map(t => {
        if (t.id === id) {
            t.unlocked = true;
        }
        return t;
    });

    localStorage.setItem("tickets", JSON.stringify(tickets));

    loadUserTickets();
}


/* -------------------------
   6. ADMIN LOGOUT
-------------------------- */
function logout() {
    localStorage.removeItem("adminAccess");
    window.location.href = "login.html";
}


/* -------------------------
   7. AUTO LOAD ON PAGE OPEN
-------------------------- */
window.onload = function () {
    displayTickets();
    loadUserTickets();
};