const events = [
{ id: 1, name: "TechFest", date: "2026-05-10", venue: "NSU Auditorium" },
{ id: 2, name: "Startup Summit", date: "2026-06-18", venue: "Convention Center" }
];

const participants = [
{ id: 1, name: "Rahim", email: "[rahim@email.com](mailto:rahim@email.com)" },
{ id: 2, name: "Karim", email: "[karim@email.com](mailto:karim@email.com)" }
];

let registrations = [];

// Populate Events Table
const eventTable = document.getElementById("eventTable");
events.forEach(e => {
let row = eventTable.insertRow();
row.insertCell(0).innerText = e.name;
row.insertCell(1).innerText = e.date;
row.insertCell(2).innerText = e.venue;
});

// Populate Participants Table
const participantTable = document.getElementById("participantTable");
participants.forEach(p => {
let row = participantTable.insertRow();
row.insertCell(0).innerText = p.name;
row.insertCell(1).innerText = p.email;
});

// Populate Dropdowns
const eventSelect = document.getElementById("eventSelect");
const participantSelect = document.getElementById("participantSelect");

events.forEach(e => {
let option = document.createElement("option");
option.value = e.id;
option.text = e.name;
eventSelect.add(option);
});

participants.forEach(p => {
let option = document.createElement("option");
option.value = p.id;
option.text = p.name;
participantSelect.add(option);
});

// Handle Registration
document.getElementById("regForm").addEventListener("submit", function(e){
e.preventDefault();

```
let participantId = participantSelect.value;
let eventId = eventSelect.value;

let participant = participants.find(p => p.id == participantId);
let event = events.find(e => e.id == eventId);

registrations.push({
    participant: participant.name,
    event: event.name
});

updateRegistrationList();
```

});

function updateRegistrationList() {
const list = document.getElementById("registrationList");
list.innerHTML = "";

```
registrations.forEach(r => {
    let li = document.createElement("li");
    li.innerText = r.participant + " registered for " + r.event;
    list.appendChild(li);
});
```

}

// Navigation
function showSection(sectionId) {
document.querySelectorAll(".section").forEach(sec => {
sec.classList.add("hidden");
});

```
document.getElementById(sectionId).classList.remove("hidden");
```

}
