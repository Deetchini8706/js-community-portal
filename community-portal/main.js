// =============================================
// EX 1 - Basics & Setup
// =============================================
console.log("Welcome to the Community Portal");

window.onload = function () {
  alert("Page fully loaded!");
  loadEvents();
  renderCards(events);
};

// =============================================
// EX 2 - Data Types & Operators
// =============================================
const portalName = "Community Event Portal";
const portalDate = "2026-06-01";
let totalSeats = 100;

console.log(`Portal: ${portalName} | Launch: ${portalDate} | Seats: ${totalSeats}`);
totalSeats--;
console.log(`Seats after one registration: ${totalSeats}`);

// =============================================
// EX 3 - Conditionals, Loops, Error Handling
// =============================================
const today = new Date();

const events = [
  { name: "Music Night",     date: "2026-07-15", seats: 10, category: "Music"    }, // ✅
  { name: "Baking Workshop", date: "2025-03-10", seats: 5,  category: "Workshop" }, // ❌ past
  { name: "Food Fair",       date: "2026-09-01", seats: 0,  category: "Food"     }, // ❌ no seats
  { name: "Sports Day",      date: "2026-10-05", seats: 20, category: "Sports"   }, // ✅
  { name: "Jazz Evening",    date: "2026-11-10", seats: 15, category: "Music"    }, // ✅
  { name: "Art Exhibition",  date: "2025-01-20", seats: 8,  category: "Workshop" }, // ❌ past
  { name: "Food Carnival",   date: "2026-12-01", seats: 30, category: "Food"     }, // ✅
  { name: "Marathon Run",    date: "2025-04-15", seats: 0,  category: "Sports"   }  // ❌ past + no seats
];

events.forEach(event => {
  const eventDate = new Date(event.date);
  if (eventDate < today || event.seats === 0) {
    console.log(`${event.name} - Not Available`);
  } else {
    console.log(`${event.name} - Available`);
  }
});

function register(eventName) {
  try {
    const event = events.find(e => e.name === eventName);
    if (!event) throw new Error("Event not found!");
    if (event.seats <= 0) throw new Error("No seats available!");
    event.seats--;
    console.log(`Registered for ${event.name}. Seats left: ${event.seats}`);
  } catch (err) {
    console.error("Registration Error:", err.message);
    alert(err.message);
  }
}

// =============================================
// EX 4 - Functions, Closures, Higher-Order
// =============================================
function addEvent(name, category, seats, date) {
  events.push({ name, category, seats, date });
}

function filterEventsByCategory(category, callback) {
  return events.filter(e => callback(e, category));
}

function categoryTracker(category) {
  let count = 0;
  return function () {
    count++;
    console.log(`Total registrations for ${category}: ${count}`);
  };
}

const trackMusic = categoryTracker("Music");
trackMusic();
trackMusic();

// =============================================
// EX 5 - Objects & Prototypes
// =============================================
function EventObj(name, date, seats, category) {
  this.name     = name;
  this.date     = date;
  this.seats    = seats;
  this.category = category;
}

EventObj.prototype.checkAvailability = function () {
  return this.seats > 0 ? "Available" : "Full";
};

const sampleEvent = new EventObj("Music Night", "2026-07-15", 10, "Music");
console.log(sampleEvent.checkAvailability());
Object.entries(sampleEvent).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

// =============================================
// EX 6 - Arrays & Methods
// =============================================
const musicEvents = events.filter(e => e.category === "Music");
console.log("Music Events:", musicEvents);

const eventCards = events.map(e => `${e.category}: ${e.name}`);
console.log("Event Cards:", eventCards);

// =============================================
// EX 7 - DOM Manipulation (no buttons on cards)
// =============================================
function renderCards(list) {
  const container = document.querySelector("#events-container");
  container.innerHTML = "";

  const categoryEmoji = {
    Music:    "🎵",
    Workshop: "🛠️",
    Food:     "🍽️",
    Sports:   "⚽"
  };

  list.forEach(event => {
    const eventDate   = new Date(event.date);
    const isAvailable = eventDate >= today && event.seats > 0;
    const emoji       = categoryEmoji[event.category] || "🎉";

    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `
      <span class="event-card-emoji">${emoji}</span>
      <h3>${event.name}</h3>
      <div class="meta">
        <div class="meta-item">
          <span class="icon">📅</span> Date: ${event.date}
        </div>
        <div class="meta-item">
          <span class="icon">🏷️</span> Category: ${event.category}
        </div>
        <div class="meta-item">
          <span class="icon">💺</span> Seats: ${event.seats}
        </div>
      </div>
      <span class="badge ${isAvailable ? "available" : "unavailable"}">
        ${isAvailable ? "✅ Available" : "❌ Not Available"}
      </span>
    `;
    container.appendChild(card);
  });
}

// =============================================
// EX 8 - Event Handling
// =============================================
document.querySelector("#searchInput").addEventListener("keyup", function () {
  const query    = this.value.toLowerCase();
  const filtered = events.filter(e =>
    e.name.toLowerCase().includes(query)
  );
  renderCards(filtered);
});

document.querySelector("#categoryFilter").onchange = function () {
  const selected = this.value;
  if (selected === "all") {
    renderCards(events);
  } else {
    const filtered = events.filter(e => e.category === selected);
    renderCards(filtered);
  }
};

// =============================================
// EX 9 - Async JS / Async Await
// =============================================
async function loadEvents() {
  document.querySelector("#spinner").style.display = "block";
  try {
    const res  = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=3"
    );
    const data = await res.json();
    console.log("Fetched mock data:", data);
  } catch (err) {
    console.error("Failed to fetch:", err);
  } finally {
    document.querySelector("#spinner").style.display = "none";
  }
}

// =============================================
// EX 10 - Modern JS ES6+
// =============================================
function createEvent(name, category = "General", seats = 20) {
  return { name, category, seats };
}

const { name, category, seats } = events[0];
console.log(`Destructured → Name: ${name}, Category: ${category}, Seats: ${seats}`);

const clonedEvents  = [...events];
const filteredClone = clonedEvents.filter(e => e.category === "Music");
console.log("Cloned & Filtered:", filteredClone);

// =============================================
// EX 11 - Working with Forms
// =============================================
document.querySelector("#registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  document.querySelector("#nameError").textContent  = "";
  document.querySelector("#emailError").textContent = "";

  const userName  = e.target.elements["name"].value.trim();
  const userEmail = e.target.elements["email"].value.trim();
  const userEvent = e.target.elements["event"].value;

  let valid = true;

  if (!userName) {
    document.querySelector("#nameError").textContent = "⚠️ Name is required.";
    valid = false;
  }

  if (!userEmail.includes("@")) {
    document.querySelector("#emailError").textContent = "⚠️ Enter a valid email.";
    valid = false;
  }

  if (valid) {
    submitRegistration({
      name:  userName,
      email: userEmail,
      event: userEvent
    });
  }
});

// =============================================
// EX 12 - AJAX & Fetch API POST
// =============================================
async function submitRegistration(userData) {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(userData)
    });

    if (!res.ok) throw new Error("Server error");
    const data = await res.json();
    console.log("Submitted:", data);

    setTimeout(() => {
      document.querySelector("#message").textContent =
        `✅ ${userData.name} registered for ${userData.event}!`;
    }, 1500);

  } catch (err) {
    console.error("Error:", err.message);
    document.querySelector("#message").textContent = "❌ Registration failed.";
  }
}

// =============================================
// EX 13 - Debugging & Testing
// =============================================
console.log("=== DEBUG INFO ===");
console.log("Total events loaded:", events.length);
console.log("Events list:", events);

function debugRegistration(eventName) {
  console.log(`\n--- Debug: Registering for "${eventName}" ---`);
  const event = events.find(e => e.name === eventName);
  console.log("Event found:", event);
  if (!event) {
    console.error("ERROR: Event not found!");
    return;
  }
  console.log("Seats available:", event.seats);
  if (event.seats <= 0) {
    console.warn("WARNING: No seats left!");
    return;
  }
  console.log("Registration successful ✅");
}

debugRegistration("Music Night");
debugRegistration("Food Fair");

// =============================================
// EX 14 - jQuery
// =============================================
$(document).ready(function () {
  $(".event-card").fadeIn(800);

  $("#registerBtn").click(function () {
    console.log("Register button clicked via jQuery");
  });

  $("#cancelBtn").click(function () {
    $(".event-card").fadeOut(500);
  });

  $("#showBtn").click(function () {
    $(".event-card").fadeIn(500);
  });
});