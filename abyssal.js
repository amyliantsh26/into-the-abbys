// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Simple search: highlight matching text on this page
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

if (searchForm && searchInput) {
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const keyword = searchInput.value.trim().toLowerCase();
    const mainEl = document.querySelector('main');
    const searchableText = mainEl ? mainEl.innerText.toLowerCase() : '';

    if (!keyword) {
      alert('Please enter a search keyword.');
    } else if (searchableText.includes(keyword)) {
      alert('"' + searchInput.value.trim() + '" was found on this page.');
    } else {
      alert('No result found for "' + searchInput.value.trim() + '".');
    }
  });
}


// ===== POP-UP INFO SPECIES =====
(() => {
    // Info untuk setiap card: [penerangan, fakta 1, fakta 2, video]
    const data = {
        "Fish": ["Reef fish such as clownfish live among corals and sea anemones.", "Clownfish shelter in sea anemones.", "Many reef fish use bright colours to communicate.", "clownfish"],
        "Coral": ["Corals are animals that live in colonies and can build large reefs.", "Many corals get food from algae living inside them.", "Reefs provide homes for many marine species.", "coral"],
        "Turtle": ["Sea turtles are reptiles that spend most of their lives in the ocean.", "They breathe air at the surface.", "Females return to beaches to lay eggs.", "green-sea-turtle"],
        "Jellyfish": ["Jellyfish are soft-bodied animals that move using gentle pulses.", "They have no brain or heart.", "Some jellyfish can produce light.", "jellyfish"],
        "Squid": ["Squid are fast swimmers with large eyes and long arms.", "They move by jet propulsion.", "Many squid can change colour.", "giant-squid"],
        "Octopus": ["Octopuses are intelligent animals with eight arms.", "They have three hearts.", "They can change colour to hide.", "octopus"],
        "Anglerfish": ["Anglerfish use a glowing lure to attract prey in the dark.", "The light comes from bacteria in the lure.", "Their large mouths help them catch prey.", "anglerfish"],
        "Lanternfish": ["Lanternfish are small deep-sea fish with light organs on their bodies.", "Many swim up towards the surface at night.", "They are food for many larger animals.", "lanternfish"],
        "Tripod Fish": ["The tripod fish rests on the seafloor using long fin rays.", "It faces the current to catch small prey.", "Its fins help it sense food in the dark.", "tripodfish"],
        "Dumbo Octopus": ["Dumbo octopuses have ear-like fins on their heads.", "They flap these fins to swim.", "They live very deep in the ocean.", "dumbo-octopus"],
        "Giant Isopod": ["Giant isopods are large crustaceans that live on the seafloor.", "They feed on dead animals that sink.", "They can survive a long time without food.", "giant-isopod"]
    };

    // Style pop-up
    const style = document.createElement("style");
    style.textContent = `
        .zp { position: fixed; inset: 0; z-index: 2000; display: none; align-items: center; justify-content: center; padding: 20px; background: rgba(0,0,0,.75); }
        .zp.open { display: flex; }
        .zp-box { position: relative; width: 100%; max-width: 560px; max-height: 90vh; overflow-y: auto; border-radius: 12px; background: #0b2b38; color: #eef6f7; }
        .zp-box img, .zp-box video { display: block; width: 100%; height: 260px; object-fit: cover; }
        .zp-text { padding: 20px 24px; line-height: 1.6; }
        .zp-text small { color: #83e4d1; letter-spacing: 2px; }
        .zp-close { position: absolute; top: 10px; right: 10px; z-index: 1; width: 36px; height: 36px; border: 0; border-radius: 50%; background: #031c27; color: #fff; font-size: 22px; cursor: pointer; }
    `;
    document.head.appendChild(style);

    // Kotak pop-up
    const popup = document.createElement("div");
    popup.className = "zp";
    popup.innerHTML = '<div class="zp-box" role="dialog" aria-modal="true"><button class="zp-close" aria-label="Close">×</button><div class="zp-media"></div><div class="zp-text"></div></div>';
    document.body.appendChild(popup);
    const media = popup.querySelector(".zp-media");
    const text = popup.querySelector(".zp-text");

    function closePopup() {
        popup.classList.remove("open");
        media.innerHTML = "";
        document.body.style.overflow = "";
    }

    document.querySelectorAll("a.card, a.species-card").forEach((card) => {
        card.addEventListener("click", (event) => {
            const img = card.querySelector("img");
            const name = card.textContent.replace("↗", "").trim().toLowerCase();
            const key = Object.keys(data).find((k) => k.toLowerCase() === name);
            if (!key) return;
            event.preventDefault();

            const [about, fact1, fact2, video] = data[key];
            const poster = img ? img.src : "";
            const heading = document.querySelector("h1");
            media.innerHTML = video
                ? `<video src="videos/${video}.mp4" poster="${poster}" autoplay muted loop controls playsinline></video>`
                : `<img src="${poster}" alt="${key}">`;
            text.innerHTML = `<small>${heading ? heading.textContent : ""}</small><h2>${key}</h2><p>${about}</p><ul><li>${fact1}</li><li>${fact2}</li></ul>`;
            popup.classList.add("open");
      const popupVideo = media.querySelector("video");
      if (popupVideo) {
        popupVideo.load();
        popupVideo.play().catch(() => {
          // User can start the video using the playback controls.
        });
      }
            document.body.style.overflow = "hidden";
        });
    });

    popup.querySelector(".zp-close").addEventListener("click", closePopup);
    popup.addEventListener("click", (e) => { if (e.target === popup) closePopup(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopup(); });
})();