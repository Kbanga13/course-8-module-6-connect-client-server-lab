function renderEvent(event) {
  const li = document.createElement("li");
  li.textContent = event.title;
  document.querySelector("#event-list").appendChild(li);
}

function loadEvents() {
  fetch("http://localhost:5000/events")
    .then((response) => response.json())
    .then((events) => {
      events.forEach(renderEvent);
    })
    .catch((error) => console.error("Error loading events:", error));
}

function handleFormSubmit(event) {
  event.preventDefault();
  const titleInput = document.querySelector("#title");
  const title = titleInput.value.trim();

  // Skip the POST entirely on empty/whitespace input — server would 400,
  // but a no-op feels right for an accidental submit.
  if (!title) {
    return;
  }

  fetch("http://localhost:5000/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  })
    .then((response) => response.json())
    .then((newEvent) => {
      renderEvent(newEvent);
      titleInput.value = "";
    })
    .catch((error) => console.error("Error adding event:", error));
}

document.querySelector("form").addEventListener("submit", handleFormSubmit);

// Script is loaded at the end of <body>, so the DOM is already parsed —
// safe to query and populate immediately without DOMContentLoaded.
loadEvents();
