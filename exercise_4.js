const eventList = [];

function addEvent(name, category, seats) {
  eventList.push({ name, category, seats });
}

function registerUser(event) {
  if (event.seats > 0) event.seats--;
}

function filterEventsByCategory(category, callback) {
  return eventList.filter(e => callback(e, category));
}

// Closure – tracks total registrations per category
function categoryTracker(category) {
  let count = 0;
  return function() {
    count++;
    console.log(`Total registrations for ${category}: ${count}`);
  };
}

const trackMusic = categoryTracker("Music");
trackMusic(); // 1
trackMusic(); // 2

// Using the higher-order filter
addEvent("Music Night", "Music", 10);
addEvent("Food Fair", "Food", 5);
const musicEvents = filterEventsByCategory("Music", (e, cat) => e.category === cat);
console.log(musicEvents);