const eventName = "Music Night";
const eventDate = "2025-06-15";
let seats = 50;

console.log(`Event: ${eventName} on ${eventDate}. Seats left: ${seats}`);

seats--; // someone registered
console.log(`Seats after registration: ${seats}`);