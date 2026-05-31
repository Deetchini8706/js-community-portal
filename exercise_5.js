function Event(name, date, seats, category) {
  this.name     = name;
  this.date     = date;
  this.seats    = seats;
  this.category = category;
}

Event.prototype.checkAvailability = function() {
  return this.seats > 0 ? "Available" : "Full";
};

const e1 = new Event("Music Night", "2025-06-15", 10, "Music");
console.log(e1.checkAvailability()); // "Available"

// List all properties
Object.entries(e1).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});