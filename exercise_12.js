async function submitRegistration(userData) {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });

    if (!res.ok) throw new Error("Server error");
    const data = await res.json();
    console.log("Success:", data);

    // Simulate delay
    setTimeout(() => {
      document.querySelector("#message").textContent = "Registration successful!";
    }, 1500);

  } catch (err) {
    console.error("Failed:", err.message);
    document.querySelector("#message").textContent = "Registration failed.";
  }
}

submitRegistration({ name: "Arun", email: "arun@email.com", event: "Music Night" });