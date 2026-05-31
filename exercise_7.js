const container = document.querySelector("#events-container");

const events = [
  { name: "Music Night", date: "June 15", seats: 10 }
];

events.forEach(event => {
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `
    <h3>${event.name}</h3>
    <p>Date: ${event.date}</p>
    <p>Seats: ${event.seats}</p>
    <button onclick="register(this, ${event.seats})">Register</button>
  `;
  container.appendChild(card);
});

function register(btn, seats) {
  if (seats > 0) {
    btn.previousElementSibling.textContent = `Seats: ${seats - 1}`;
  }
}