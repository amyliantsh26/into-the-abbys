(() => {
    // =====================================
    // SELECT HTML ELEMENTS
    // =====================================

    const filterButtons = document.querySelectorAll(".filter");
    const speciesCards = document.querySelectorAll(".species-card");

    const speciesSearchForm = document.getElementById("searchForm");
    const speciesSearchInput = document.getElementById("searchInput");
    const speciesCount = document.getElementById("speciesCount");
    const emptyMessage = document.getElementById("emptyMessage");

    // Pop-up elements
    const speciesModal = document.getElementById("speciesModal");
    const closeModal = document.getElementById("closeModal");

    const speciesVideo = document.getElementById("speciesVideo");
    const videoSource = document.getElementById("videoSource");

    const modalTitle = document.getElementById("modalTitle");
    const modalCategory = document.getElementById("modalCategory");
    const modalHabitat = document.getElementById("modalHabitat");
    const modalDescription = document.getElementById("modalDescription");
    const modalFacts = document.getElementById("modalFacts");

    // =====================================
    // SPECIES INFORMATION
    // =====================================

    const speciesData = {
        "Clownfish": {
            category: "FISH",
            habitat: "Sunlight Zone",
            video: "videos/clownfish.mp4",
            description:
                "Clownfish are colourful marine fish commonly found living among sea anemones. They have a special relationship with anemones, which provide protection.",
            facts: [
                "Clownfish usually live in warm ocean waters.",
                "They live among sea anemones for protection.",
                "They feed on small organisms and algae."
            ]
        },
        "Humpback Whale": {
            category: "MAMMAL",
            habitat: "Sunlight Zone",
            video: "videos/humpback-whale.mp4",
            description:
                "Humpback whales are large marine mammals known for their songs, long migrations and impressive movements through the ocean.",
            facts: [
                "Humpback whales produce complex songs.",
                "They migrate across long distances.",
                "They feed mainly on small fish and krill."
            ]
        },
        "Green Sea Turtle": {
            category: "REPTILE",
            habitat: "Sunlight Zone",
            video: "videos/green-sea-turtle.mp4",
            description:
                "Green sea turtles are marine reptiles that spend most of their lives in the ocean. They are important to healthy marine ecosystems.",
            facts: [
                "Green sea turtles can travel long distances.",
                "They return to beaches to lay their eggs.",
                "Adult green sea turtles mainly eat seagrass and algae."
            ]
        },
        "Jellyfish": {
            category: "OTHER",
            habitat: "Twilight Zone",
            video: "videos/jellyfish.mp4",
            description:
                "Jellyfish are soft-bodied marine animals that move through the water using gentle pulses. They can be found in oceans around the world.",
            facts: [
                "Jellyfish have existed for millions of years.",
                "They do not have a brain or heart.",
                "Some jellyfish can produce light."
            ]
        },
        "Giant Squid": {
            category: "OTHER",
            habitat: "Twilight & Midnight Zone",
            video: "videos/giant-squid.mp4",
            description:
                "The giant squid is a mysterious deep-sea animal with a large body, long tentacles and very large eyes.",
            facts: [
                "Giant squid live in deep ocean environments.",
                "They have some of the largest eyes in the animal kingdom.",
                "They are rarely observed in their natural habitat."
            ]
        },
        "Anglerfish": {
            category: "FISH",
            habitat: "Midnight Zone",
            video: "videos/anglerfish.mp4",
            description:
                "Anglerfish are deep-sea fish recognised by the light-producing lure found above their heads. This special feature helps some species attract prey in dark waters.",
            facts: [
                "Some anglerfish produce their own light.",
                "They live in deep and dark ocean environments.",
                "Their large mouths help them catch prey."
            ]
        }
    };

    // =====================================
    // ACTIVE CATEGORY & FOCUS
    // =====================================

    let activeCategory = "All";
    let lastFocusedCard = null;

    // =====================================
    // UPDATE SPECIES DISPLAY
    // =====================================

    function updateSpecies() {
        const searchTerm = speciesSearchInput
            ? speciesSearchInput.value.trim().toLowerCase()
            : "";

        let visibleCount = 0;

        speciesCards.forEach((card) => {
            const category = card.dataset.category || "";
            const name = (card.dataset.name || "").toLowerCase();

            const matchesCategory =
                activeCategory === "All" || category === activeCategory;
            const matchesSearch = name.includes(searchTerm);
            const showCard = matchesCategory && matchesSearch;

            card.hidden = !showCard;

            if (showCard) {
                visibleCount++;
            }
        });

        if (speciesCount) {
            speciesCount.textContent = visibleCount + " species";
        }

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }
    }

    // =====================================
    // CATEGORY FILTER BUTTONS
    // =====================================

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.filter || "All";

            filterButtons.forEach((item) => {
                item.classList.toggle("active", item === button);
            });

            updateSpecies();
        });
    });

    // =====================================
    // SEARCH SPECIES
    // =====================================

    if (speciesSearchInput) {
        speciesSearchInput.addEventListener("input", updateSpecies);
    }

    if (speciesSearchForm) {
        speciesSearchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            updateSpecies();
        });
    }

    // =====================================
    // OPEN SPECIES POP-UP
    // =====================================

    function openSpeciesModal(speciesName, triggerEl = null) {
        const species = speciesData[speciesName];

        if (!species || !speciesModal) {
            return;
        }

        lastFocusedCard = triggerEl;

        if (modalTitle) modalTitle.textContent = speciesName;
        if (modalCategory) modalCategory.textContent = species.category;
        if (modalHabitat) modalHabitat.textContent = species.habitat;
        if (modalDescription) modalDescription.textContent = species.description;

        if (modalFacts) {
            modalFacts.innerHTML = "";
            species.facts.forEach((fact) => {
                const listItem = document.createElement("li");
                listItem.textContent = fact;
                modalFacts.appendChild(listItem);
            });
        }

        if (speciesVideo && videoSource) {
            speciesVideo.pause();
            speciesVideo.removeAttribute("src");
            videoSource.src = species.video;
            speciesVideo.muted = true;
            speciesVideo.playsInline = true;
            speciesVideo.load();
        }

        // Show the modal before starting the video.
        speciesModal.style.display = "flex";
        speciesModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (speciesVideo) {
            speciesVideo.play().catch(() => {
                // If autoplay is blocked, use the video controls to start playback.
            });
        }

        if (closeModal) {
            closeModal.focus();
        }
    }

    // =====================================
    // CLICK SPECIES CARD
    // =====================================

    speciesCards.forEach((card) => {
        card.addEventListener("click", () => {
            openSpeciesModal(card.dataset.name, card);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openSpeciesModal(card.dataset.name, card);
            }
        });
    });

    // =====================================
    // CLOSE SPECIES POP-UP
    // =====================================

    function closeSpeciesModal() {
        if (!speciesModal) {
            return;
        }

        if (speciesVideo) {
            speciesVideo.pause();
            speciesVideo.currentTime = 0;
            speciesVideo.removeAttribute("src");
            if (videoSource) {
                videoSource.removeAttribute("src");
            }
            speciesVideo.load();
        }

        speciesModal.style.display = "none";
        speciesModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (lastFocusedCard) {
            lastFocusedCard.focus();
            lastFocusedCard = null;
        }
    }

    if (closeModal) {
        closeModal.addEventListener("click", closeSpeciesModal);
    }

    if (speciesModal) {
        speciesModal.addEventListener("click", (event) => {
            if (event.target === speciesModal) {
                closeSpeciesModal();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            speciesModal &&
            speciesModal.style.display === "flex"
        ) {
            closeSpeciesModal();
        }
    });

    // =====================================
    // GET SEARCH VALUE FROM URL
    // =====================================

    const urlParams = new URLSearchParams(window.location.search);
    const searchValue = urlParams.get("q");

    if (searchValue && speciesSearchInput) {
        speciesSearchInput.value = searchValue;
    }

    // =====================================
    // INITIAL DISPLAY
    // =====================================

    updateSpecies();
})();