const API_URL = "restaurant.json";


const restaurantList = document.getElementById("restaurant-list");

async function loadRestaurants() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    restaurantList.innerHTML = "";

    data.forEach(r => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${r.image}" alt="${r.name}">
        <div class="info">
          <h3>${r.name}</h3>
          <p>${r.cuisine}</p>
          <p class="rating">⭐ ${r.rating} • ${r.time}</p>
        </div>
      `;

      restaurantList.appendChild(card);
    });

  } catch (err) {
    restaurantList.innerHTML = "<p>Failed to load restaurants 😢</p>";
    console.error(err);
  }
}
loadRestaurants();