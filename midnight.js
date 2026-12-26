// MOBILE NAVIGATION
// Get the mobile menu button and navigation links
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

// Check whether both elements exist
if (menuToggle && navLinks) {

  // Add click event to open or close the navigation menu
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// SEARCH FUNCTION
// Get the search form and search input field
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

if (searchForm && searchInput) {

  // Run the search when the form is submitted
  searchForm.addEventListener('submit', (event) => {

    // Prevent the form from reloading the page
    event.preventDefault();

    // Get the search keyword and convert it to lowercase
    const keyword = searchInput.value.trim().toLowerCase();

    // Get the main content of the current page
    const mainEl = document.querySelector('main');

    // Convert the page content into lowercase for searching
    const searchableText = mainEl ? mainEl.innerText.toLowerCase() : '';

    // Display a message if the search field is empty
    if (!keyword) {
      alert('Please enter a search keyword.');

    // Check whether the keyword exists on the current page
    } else if (searchableText.includes(keyword)) {
      alert('"' + searchInput.value.trim() + '" was found on this page.');

    // Display a message if no matching keyword is found
    } else {
      alert('No result found for "' + searchInput.value.trim() + '".');
    }
  });
}

// POP-UP INFORMATION FOR SPECIES
(() => {

    // Store information about each marine species
    // Each array contains: description, fact 1, fact 2 and video name
    const data = {

        "Fish": [
            "Reef fish such as clownfish live among corals and sea anemones.",
            "Clownfish shelter in sea anemones.",
            "Many reef fish use bright colours to communicate.",
            "clownfish"
        ],

        "Coral": [
            "Corals are animals that live in colonies and can build large reefs.",
            "Many corals get food from algae living inside them.",
            "Reefs provide homes for many marine species.",
            "coral"
        ],

        "Turtle": [
            "Sea turtles are reptiles that spend most of their lives in the ocean.",
            "They breathe air at the surface.",
            "Females return to beaches to lay eggs.",
            "green-sea-turtle"
        ],

        "Jellyfish": [
            "Jellyfish are soft-bodied animals that move using gentle pulses.",
            "They have no brain or heart.",
            "Some jellyfish can produce light.",
            "jellyfish"
        ],

        "Squid": [
            "Squid are fast swimmers with large eyes and long arms.",
            "They move by jet propulsion.",
            "Many squid can change colour.",
            "giant-squid"
        ],

        "Octopus": [
            "Octopuses are intelligent animals with eight arms.",
            "They have three hearts.",
            "They can change colour to hide.",
            "octopus"
        ],

        "Anglerfish": [
            "Anglerfish use a glowing lure to attract prey in the dark.",
            "The light comes from bacteria in the lure.",
            "Their large mouths help them catch prey.",
            "anglerfish"
        ],

        "Lanternfish": [
            "Lanternfish are small deep-sea fish with light organs on their bodies.",
            "Many swim up towards the surface at night.",
            "They are food for many larger animals.",
            "lanternfish"
        ],

        "Tripod Fish": [
            "The tripod fish rests on the seafloor using long fin rays.",
            "It faces the current to catch small prey.",
            "Its fins help it sense food in the dark."
        ],

        "Dumbo Octopus": [
            "Dumbo octopuses have ear-like fins on their heads.",
            "They flap these fins to swim.",
            "They live very deep in the ocean."
        ],

        "Giant Isopod": [
            "Giant isopods are large crustaceans that live on the seafloor.",
            "They feed on dead animals that sink.",
            "They can survive a long time without food."
        ]
    };


    // CREATE POP-UP CSS STYLES
    const style = document.createElement("style");

    // Define the CSS styling for the pop-up window
    style.textContent = `
        .zp {
            position: fixed;
            inset: 0;
            z-index: 2000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0,0,0,.75);
        }

        /* Display the pop-up when it is opened */
        .zp.open {
            display: flex;
        }

        /* Pop-up content box styling */
        .zp-box {
            position: relative;
            width: 100%;
            max-width: 560px;
            max-height: 90vh;
            overflow-y: auto;
            border-radius: 12px;
            background: #0b2b38;
            color: #eef6f7;
        }

        /* Image and video styling inside the pop-up */
        .zp-box img, .zp-box video {
            display: block;
            width: 100%;
            height: 260px;
            object-fit: cover;
        }

        /* Pop-up text content styling */
        .zp-text {
            padding: 20px 24px;
            line-height: 1.6;
        }

        /* Small heading styling */
        .zp-text small {
            color: #83e4d1;
            letter-spacing: 2px;
        }

        /* Close button styling */
        .zp-close {
            position: absolute;
            top: 10px;
            right: 10px;
            z-index: 1;
            width: 36px;
            height: 36px;
            border: 0;
            border-radius: 50%;
            background: #031c27;
            color: #fff;
            font-size: 22px;
            cursor: pointer;
        }
    `;

    // Add the pop-up CSS styles to the webpage
    document.head.appendChild(style);

    // CREATE POP-UP HTML ELEMENTS
    // Create the main pop-up container
    const popup = document.createElement("div");
    popup.className = "zp";
    // Add the pop-up structure, close button and content areas
    popup.innerHTML = '<div class="zp-box" role="dialog" aria-modal="true"><button class="zp-close" aria-label="Close">×</button><div class="zp-media"></div><div class="zp-text"></div></div>';
    // Add the pop-up container to the webpage
    document.body.appendChild(popup);
    // Get the media and text containers inside the pop-up
    const media = popup.querySelector(".zp-media");
    const text = popup.querySelector(".zp-text");

    // CLOSE POP-UP FUNCTION
    // Function to close the pop-up window
    function closePopup() {

        // Hide the pop-up
        popup.classList.remove("open");

        // Remove the image or video from the pop-up
        media.innerHTML = "";

        // Allow the webpage to scroll again
        document.body.style.overflow = "";
    }

    // DISPLAY SPECIES INFORMATION
    // Select all species cards on the webpage
    document.querySelectorAll("a.card, a.species-card").forEach((card) => {

        // Add a click event to each species card
        card.addEventListener("click", (event) => {

            // Get the image from the selected species card
            const img = card.querySelector("img");

            // Get the species name and convert it to lowercase
            const name = card.textContent.replace("↗", "").trim().toLowerCase();

            // Find the matching species information from the data object
            const key = Object.keys(data).find(
                (k) => k.toLowerCase() === name
            );
            // Stop if the selected species does not exist in the data
            if (!key) return;
            // Prevent the default link navigation
            event.preventDefault();
            // Get the species description, facts and video name
            const [about, fact1, fact2, video] = data[key];
            // Get the image source of the selected species
            const poster = img ? img.src : "";
            // Get the main heading of the current page
            const heading = document.querySelector("h1");
            // Display a video if available; otherwise, display an image
            media.innerHTML = video
                ? `<video src="videos/${video}.mp4" poster="${poster}" autoplay muted loop controls playsinline></video>`
                : `<img src="${poster}" alt="${key}">`;
            // Display the species name, description and interesting facts
            text.innerHTML = `<small>${heading ? heading.textContent : ""}</small><h2>${key}</h2><p>${about}</p><ul><li>${fact1}</li><li>${fact2}</li></ul>`;
            // Open the pop-up window
            popup.classList.add("open");
      const popupVideo = media.querySelector("video");
      if (popupVideo) {
        popupVideo.load();
        popupVideo.play().catch(() => {
          // User can start the video using the playback controls.
        });
      }
            // Prevent background scrolling while the pop-up is open
            document.body.style.overflow = "hidden";
        });
    });

    // POP-UP CLOSE EVENTS
    // Close the pop-up when the close button is clicked
    popup.querySelector(".zp-close").addEventListener("click", closePopup);
    // Close the pop-up when the user clicks outside the content box
    popup.addEventListener("click", (e) => {
        if (e.target === popup) closePopup();
    });
    // Close the pop-up when the Escape key is pressed
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closePopup();
    });

})();
