const grandparent = document.getElementById("grandparent");

grandparent.addEventListener("click", function (event) {

  console.log("----- Event Object Details -----");
  console.log("event.type:", event.type);
  console.log("event.target:", event.target);
  console.log("event.currentTarget:", event.currentTarget);
  console.log("event.bubbles:", event.bubbles);
  console.log("event.eventPhase:", event.eventPhase); 

  if (event.target.id === "child") {
    console.log("Child button clicked (handled by delegation)");
  }

  if (event.target.id === "parent") {
    console.log("Parent div clicked");
  }

  if (event.target.id === "grandparent") {
    console.log("Grandparent div clicked");
  }

});
