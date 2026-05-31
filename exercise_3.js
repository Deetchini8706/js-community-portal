const events = [
  { name: "Music Night", date: "2025-06-15", seats: 10 },
  { name: "Art Expo",    date: "2023-01-01", seats: 0 },
  { name: "Food Fair",   date: "2025-07-20", seats: 5 }
];

const today = new Date();

events.forEach(event => {
  const eventDate = new Date(event.date);
  if (eventDate < today || event.seats === 0) {
    console.log(`${event.name} is not available.`);
  } else {
    console.log(`${event.name} is available!`);
  }
});

function register(event) {
  try {
    if (event.seats <= 0) throw new Error("No seats available!");
    event.seats--;
    console.log(`Registered for ${event.name}`);
  } catch (err) {
    console.error("Registration failed:", err.message);
  }
}