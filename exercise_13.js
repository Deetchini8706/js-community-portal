// Exercise 13 - Debugging & Testing

const events = [
  { name: "Music Night",     date: "2025-06-15", seats: 10, category: "Music"    },
  { name: "Baking Workshop", date: "2025-07-10", seats: 5,  category: "Workshop" },
  { name: "Food Fair",       date: "2025-08-01", seats: 0,  category: "Food"     },
  { name: "Sports Day",      date: "2023-01-01", seats: 20, category: "Sports"   }
];

// Task 1: Log all events to inspect data
console.log("=== ALL EVENTS ===");
console.table(events);

// Task 2: Debug a registration step by step
function debugRegistration(eventName) {
  console.log(`\n--- Registering for: "${eventName}" ---`);

  // Step 1: Find event
  const event = events.find(e => e.name === eventName);
  console.log("Step 1 - Event found:", event);

  // Step 2: Check if event exists
  if (!event) {
    console.error("ERROR: Event not found!");
    return;
  }

  // Step 3: Check seats
  console.log("Step 2 - Seats available:", event.seats);
  if (event.seats <= 0) {
    console.warn("WARNING: No seats available!");
    return;
  }

  // Step 4: Register
  event.seats--;
  console.log("Step 3 - Registration successful ✅");
  console.log("Step 4 - Seats remaining:", event.seats);
}

// Test with valid event
debugRegistration("Music Night");

// Test with full event
debugRegistration("Food Fair");

// Test with wrong name
debugRegistration("Unknown Event");

// Task 3: Simulate fetch payload log
const formData = {
  name:  "Arun",
  email: "arun@email.com",
  event: "Music Night"
};

console.log("\n=== FETCH PAYLOAD ===");
console.log("Sending data:", JSON.stringify(formData));

// Task 4: Use console.time to measure performance
console.time("filterTime");
const musicEvents = events.filter(e => e.category === "Music");
console.timeEnd("filterTime");
console.log("Filtered Music Events:", musicEvents);

