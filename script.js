document.addEventListener("DOMContentLoaded", function () {

```
const events = [
    { id: 1, name: "TechFest", date: "2026-05-10", venue: "NSU Auditorium" },
    { id: 2, name: "Startup Summit", date: "2026-06-18", venue: "Convention Center" }
];

const participants = [
    { id: 1, name: "Rahim", email: "rahim@email.com" },
    { id: 2, name: "Karim", email: "karim@email.com" }
];

let registrations = [];

// EVENTS TABLE
const eventTable = document.getElementById("eventTable");
events.forEach(e => {
    let row = eventTable.insertRow();
    row.insertCell(0).innerText = e.name;
    row.insertCell(1).innerText = e.date;
    row.insertCell(2).innerText = e.venue;
});

// PARTICIPANTS TABLE
const participantTable = document.getElementById("participantTable");
participants.forEach(p => {
    let row = participantTable.insertRow();
    row.insertCell(0).innerText = p.name;
    row.insertCell(1).innerText = p.email;
});

// DROPDOWNS
const eventSelect = document.getElementById("eventSelect");
const participantSelect = document.getElementById("participantSelect");

events.forEach(e => {
    let option = document.createElement("option");
    option.value = e.id;
    option.text = e.name;
    eventSelect.appendChild(option);
});

participants.forEach(p => {
    let option = document.createElement("option");
    option.value = p.id;
    option.text = p.name;
    participantSelect.appendChild(option);
});

// REGISTRATION FORM
document.getElementById("regForm").addEventListener("submit", function(e){
    e.preventDefault();

    let pId = participantSelect.value;
    let eId = eventSelect.value;

    let participant = participants.find(p => p.id == pId);
    let event = events.find(ev => ev.id == eId);

    registrations.push({
        participant: participant.name,
        event: event.name
    });

    updateRegistrationList();
    alert("Registration Successful!");
});

function updateRegistrationList() {
    const list = document.getElementById("registrationList");
    list.innerHTML = "";

    registrations.forEach(r => {
        let li = document.createElement("li");
        li.innerText = r.participant + " → " + r.event;
        list.appendChild(li);
    });
}

// NAVIGATION FIX
window.showSection = function(sectionId) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";
};
```

});
