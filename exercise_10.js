// Default parameters
function createEvent(name, category = "General", seats = 20) {
  return { name, category, seats };
}

// Destructuring
const event = { name: "Music Night", category: "Music", seats: 10 };
const { name, category, seats } = event;
console.log(name, category, seats);

// Spread operator to clone before filtering
const allEvents = [event];
const cloned = [...allEvents];
const filtered = cloned.filter(e => e.category === "Music");