const events = [];

// Add events
events.push({ name: "Music Night", category: "Music" });
events.push({ name: "Baking Workshop", category: "Workshop" });
events.push({ name: "Jazz Evening", category: "Music" });

// Filter only music events
const musicEvents = events.filter(e => e.category === "Music");
console.log(musicEvents);

// Format display cards
const cards = events.map(e => `${e.category} on ${e.name}`);
console.log(cards); // ["Music on Music Night", ...]