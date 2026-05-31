// Using .then() / .catch()
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error("Error:", err));

// Using async/await with loading spinner
async function loadEvents() {
  document.querySelector("#spinner").style.display = "block";
  try {
    const res  = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Failed to load:", err);
  } finally {
    document.querySelector("#spinner").style.display = "none";
  }
}

loadEvents();