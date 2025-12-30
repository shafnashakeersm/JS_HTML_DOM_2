const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

/* CAPTURING PHASE  */
grandparent.addEventListener("click", () => {
  console.log("Grandparent - Capturing");
}, true);

parent.addEventListener("click", () => {
  console.log("Parent - Capturing");
}, true);

child.addEventListener("click", () => {
  console.log("Child - Capturing");
}, true);

/* BUBBLING PHASE (default) */
grandparent.addEventListener("click", () => {
  console.log("Grandparent - Bubbling");
});

parent.addEventListener("click", () => {
  console.log("Parent - Bubbling");
});

child.addEventListener("click", () => {
  console.log("Child - Bubbling");
});


/* EVENT DELEGATION */

grandparent.addEventListener("click", (event) => {

  if (event.target.id === "child") {
    console.log("Child clicked (handled by Grandparent)");
  }

  if (event.target.id === "parent") {
    console.log("Parent clicked (handled by Grandparent)");
  }

  if (event.target.id === "grandparent") {
    console.log("Grandparent clicked");
  }

});

