document.addEventListener("DOMContentLoaded", () => {
  console.log("Key Figures page loaded.");

  // Create an array of objects with video URLs
  const figures = [
    {
      name: "Martin Luther King Jr.",
      role: "Leader of nonviolent protests",
      note: "Southern Christian Leadership Conference (SCLC)",
      photo: "mlk.jpeg",
      video: "https://www.youtube.com/watch?v=_IB0i6bJIjw"
    },
    {
      name: "Rosa Parks",
      role: "Sparked Montgomery Bus Boycott",
      note: "Symbol of grassroots activism",
      photo: "RosaParks.jpg",
      video: "https://www.youtube.com/watch?v=76kS_7qanH8"
    },
    {
      name: "Malcolm X",
      role: "Black nationalist leader",
      note: "Later promoted Pan-Africanism",
      photo: "malcolm.jpg",
      video: "https://www.youtube.com/watch?v=tFh4OloaJMo"
    },
    {
      name: "John Lewis",
      role: "SNCC leader, later Congressman",
      note: "Key organizer of sit-ins and Freedom Rides",
      photo: "johnLewis.jpg",
      video: "https://www.youtube.com/watch?v=k6QJAGacJyU" // Fixed typo from 'videeo' to 'video'
    }
  ];

  // Get the container
  const container = document.getElementById("figures-content");

  // Loop through the objects and display them
  figures.forEach(fig => {
    const card = document.createElement("div");
    card.className = "card mb-3";
    card.style.maxWidth = "540px";

    // Extract the video ID from the URL
    let videoId = fig.video.split("v=")[1];
    if (!videoId) {
      videoId = fig.video.split("/embed/")[1].split("?")[0];
    }
    videoId = videoId ? videoId.split("&")[0] : ""; // Handle extra parameters

    card.innerHTML = `
      <div class="row g-0">
        <div class="col-md-4">
          <img src="${fig.photo}" class="img-fluid rounded-start" alt="${fig.name}">
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h5 class="card-title">${fig.name}</h5>
            <p class="card-text"><em>${fig.role}</em></p>
            <p class="card-text"><small class="text-muted">${fig.note}</small></p>
            <div class="video-container">
              <iframe width="100%" height="200" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
});