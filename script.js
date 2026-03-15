const searchButton = document.querySelector(".search button");
const searchInput = document.querySelector(".search input");
const cards = document.querySelectorAll(".card");
const regionFilter = document.getElementById("regionFilter");
const favoritesSection = document.querySelector(".favorites");

const spotDetails = {
  // Luzon
  "mayon volcano": { title:"Mayon Volcano", location:"Albay, Bicol", description:"Perfect cone-shaped volcano, one of the most active in the Philippines.", tips:"Best viewed from Cagsawa Ruins." },
  "banaue rice terraces": { title:"Banaue Rice Terraces", location:"Ifugao", description:"UNESCO site carved 2000 years ago.", tips:"Visit March–May for green terraces." },
  "intramuros": { title:"Intramuros", location:"Manila", description:"Historic walled city from Spanish era.", tips:"Explore Fort Santiago and San Agustin Church." },
  "vigan city": { title:"Vigan City", location:"Ilocos Sur", description:"UNESCO site with Spanish colonial houses.", tips:"Walk Calle Crisologo at night." },
  "baguio city": { title:"Baguio City", location:"Benguet", description:"Summer capital known for cool climate.", tips:"Visit Burnham Park and Session Road." },
  "hundred islands": { title:"Hundred Islands", location:"Pangasinan", description:"124 islands in Lingayen Gulf.", tips:"Island hopping is a must." },
  "mount pulag": { title:"Mount Pulag", location:"Benguet", description:"Third highest mountain, famous for sea of clouds.", tips:"Best climb during dry season." },
  "pagsanjan falls": { title:"Pagsanjan Falls", location:"Laguna", description:"Famous waterfall with boat ride experience.", tips:"Try the canoe ride upstream." },
  "corregidor island": { title:"Corregidor Island", location:"Cavite", description:"Historic WWII island fortress.", tips:"Join guided tours for history." },
  "pagudpud beaches": { title:"Pagudpud Beaches", location:"Ilocos Norte", description:"White sand beaches and windmills nearby.", tips:"Best for swimming and surfing." },

  // Visayas
  "chocolate hills": { title:"Chocolate Hills", location:"Bohol", description:"Over 1,200 cone-shaped hills.", tips:"Best viewed at sunrise or sunset." },
  "boracay white beach": { title:"Boracay White Beach", location:"Aklan", description:"Famous for powdery white sand and vibrant nightlife.", tips:"Book early during peak season." },
  "mactan island": { title:"Mactan Island", location:"Cebu", description:"Known for resorts, diving spots, and historical sites.", tips:"Visit the Lapu-Lapu Shrine." },
  "malapascua island": { title:"Malapascua Island", location:"Cebu", description:"Diving paradise famous for thresher sharks.", tips:"Best for scuba divers." },
  "kawasan falls": { title:"Kawasan Falls", location:"Cebu", description:"Turquoise waterfalls popular for canyoneering.", tips:"Wear aqua shoes for safety." },
  "magellan’s cross": { title:"Magellan’s Cross", location:"Cebu City", description:"Historic Christian cross planted in 1521.", tips:"Located near Basilica Minore del Santo Niño." },
  "gigantes islands": { title:"Gigantes Islands", location:"Iloilo", description:"White sand beaches, limestone cliffs, and seafood.", tips:"Try scallops and island hopping tours." },
  "gigantes lighthouse": { title:"Gigantes Lighthouse", location:"Iloilo", description:"Historic lighthouse overlooking the islands.", tips:"Best for sunset viewing." },
  "ati-atihan festival": { title:"Ati-Atihan Festival", location:"Kalibo, Aklan", description:"Colorful street festival honoring Santo Niño.", tips:"Held every January." },
  "bantayan island": { title:"Bantayan Island", location:"Cebu", description:"Relaxing island with clear waters.", tips:"Best for quiet beach holidays." },

  // Mindanao
  "mount apo": { title:"Mount Apo", location:"Davao", description:"Tallest mountain in the Philippines at 2,954 meters.", tips:"Requires 2–3 days trek." },
  "siargao island": { title:"Siargao Island", location:"Surigao del Norte", description:"Surfing capital known for Cloud 9 waves.", tips:"Best months: Sept–Nov." },
  "camiguin island": { title:"Camiguin Island", location:"Northern Mindanao", description:"Island born of fire, with volcanoes and hot springs.", tips:"Visit White Island sandbar." },
  "samal island": { title:"Samal Island", location:"Davao del Norte", description:"Known for pristine beaches and resorts.", tips:"Accessible from Davao City." },
  "tinuy-an falls": { title:"Tinuy-an Falls", location:"Surigao del Sur", description:"Dubbed the Niagara Falls of the Philippines.", tips:"Best visited in the morning." },
  "maria cristina falls": { title:"Maria Cristina Falls", location:"Iligan City", description:"Twin falls powering hydroelectric plant.", tips:"Visit the viewing deck." },
  "lake sebu": { title:"Lake Sebu", location:"South Cotabato", description:"Scenic lake with zipline and T’boli culture.", tips:"Try the 7 Falls zipline." },
  "dahilayan adventure park": { title:"Dahilayan Adventure Park", location:"Bukidnon", description:"Adventure park with Asia’s longest zipline.", tips:"Wear comfortable clothes." },
  "enchanted river": { title:"Enchanted River", location:"Surigao del Sur", description:"Mystical deep blue river.", tips:"Best visited midday for clear water." },
  "pink beach (sta. cruz)": { title:"Pink Beach (Sta. Cruz)", location:"Zamboanga City", description:"Beach with naturally pink sand.", tips:"Best visited during summer." }
};

// Search function
searchButton.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase().trim();
  const detailsBox = document.getElementById("detailsBox");
  cards.forEach(card => card.style.display = "none");

  if (spotDetails[query]) {
    cards.forEach(card => {
      if (card.querySelector("h3").textContent.toLowerCase() === query) {
        card.style.display = "block";
      }
    });
    detailsBox.innerHTML = `
      <h3>${spotDetails[query].title}</h3>
      <p><strong>📍 Location:</strong> ${spotDetails[query].location}</p>
      <p>${spotDetails[query].description}</p>
      <p><em>Tips:</em> ${spotDetails[query].tips}</p>
    `;
    detailsBox.style.display = "block";
    detailsBox.scrollIntoView({ behavior: "smooth" });
  } else {
    detailsBox.innerHTML = "<p>No extra information found for that place.</p>";
    detailsBox.style.display = "block";
  }
  searchInput.value = "";
});

// Region filter
regionFilter.addEventListener("change", () => {
  const selectedRegion = regionFilter.value;
  cards.forEach(card => {
    if (selectedRegion === "all" || card.getAttribute("data-region").toLowerCase() === selectedRegion.toLowerCase()) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// Favorites
const clearBtn = document.createElement("button");
clearBtn.textContent = "🗑️ Clear Favorites";
favoritesSection.appendChild(clearBtn);
clearBtn.addEventListener("click", () => {
  favoritesSection.querySelectorAll("div").forEach(item => item.remove());
});

cards.forEach(card => {
  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save to Favorites";
  card.appendChild(saveBtn);
  saveBtn.addEventListener("click", () => {
    const spotName = card.querySelector("h3").textContent.toLowerCase();
    const favItem = document.createElement("div");
    if (spotDetails[spotName]) {
      favItem.innerHTML = `
        <h3>${spotDetails[spotName].title}</h3>
        <p><strong>📍 Location:</strong> ${spotDetails[spotName].location}</p>
        <p>${spotDetails[spotName].description}</p>
        <p><em>Tips:</em> ${spotDetails[spotName].tips}</p>
      `;
    } else {
      favItem.innerHTML = `<strong>${spotName}</strong>`;
    }
    favoritesSection.appendChild(favItem);
  });
});
