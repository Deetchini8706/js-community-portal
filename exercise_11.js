document.querySelector("#registerForm").addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page reload

  const name  = e.target.elements["name"].value.trim();
  const email = e.target.elements["email"].value.trim();
  const event = e.target.elements["event"].value;

  if (!name) {
    document.querySelector("#nameError").textContent = "Name is required.";
    return;
  }
  if (!email.includes("@")) {
    document.querySelector("#emailError").textContent = "Enter a valid email.";
    return;
  }

  console.log(`Registering ${name} (${email}) for ${event}`);
});