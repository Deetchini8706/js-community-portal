// Exercise 14 - jQuery

// Wait until page is fully loaded before running jQuery
$(document).ready(function () {

  // Task 1: Fade in all event cards on load
  $(".event-card").hide().fadeIn(1000);

  // Task 2: Register button click handler
  $("#registerBtn").click(function () {
    alert("Registered via jQuery!");
  });

  // Task 3: Cancel button - fade out cards
  $("#cancelBtn").click(function () {
    $(".event-card").fadeOut(500);
  });

  // Task 4: Fade cards back in
  $("#showBtn").click(function () {
    $(".event-card").fadeIn(500);
  });

  console.log("jQuery is working ✅");
});
