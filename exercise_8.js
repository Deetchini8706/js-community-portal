// Register button click
document.querySelector("#registerBtn").onclick = function() {
  console.log("Registered!");
};

// Filter by category dropdown
document.querySelector("#categoryFilter").onchange = function(e) {
  const selected = e.target.value;
  console.log(`Filtering by: ${selected}`);
};

// Quick search by keydown
document.querySelector("#searchInput").addEventListener("keydown", function(e) {
  console.log(`Searching for: ${e.target.value}`);
});