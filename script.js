
(() => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    // =====================================
    // SEARCH FUNCTION
    // =====================================

    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const value = searchInput.value.trim().toLowerCase();

            // Search homepage ocean zones
            const homeCards = document.querySelectorAll(".zone-card");

            // Search Ocean Zones overview page
            const overviewCards = document.querySelectorAll(".ocean-zone-card");

            const cards = homeCards.length > 0
                ? homeCards
                : overviewCards;

            if (cards.length > 0) {
                let found = 0;

                cards.forEach((card) => {
                    const searchWords = (
                        card.dataset.search ||
                        card.textContent
                    ).toLowerCase();

                    const match = searchWords.includes(value);

                    card.style.display = match ? "" : "none";

                    if (match) {
                        found++;
                    }
                });

                const noResults = document.getElementById("noResults");

                if (noResults) {
                    noResults.style.display =
                        found > 0 ? "none" : "block";
                }

                const section = document.querySelector(
                    ".zones-section, .ocean-zones-overview"
                );

                if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                }
            }

            // Search Species page
            else {
                const searchUrl = "species.html?q=" +
                    encodeURIComponent(value);

                window.location.href = searchUrl;
            }

        });
    }

    // =====================================
    // FEEDBACK FORM
    // =====================================

    const feedbackForm = document.getElementById("feedbackForm");

    if (feedbackForm) {
        feedbackForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const thanks = document.getElementById("thanks");

            if (thanks) {
                thanks.textContent = "Thank you for your feedback!";
            }

            feedbackForm.reset();
        });
    }

    // =====================================
    // FOOTER YEAR
    // =====================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

})();

// =====================================
// HIGHLIGHT NAV: HOME / OCEAN ZONE
// =====================================
(() => {
    const section = document.getElementById("ocean-zones");
    const homeLink = document.querySelector('.nav-links a[href="index.html"]');
    const zoneLink = document.querySelector('.nav-links a[href="#ocean-zones"]');

    if (!section || !homeLink || !zoneLink) return;

    // true semasa page tengah scroll menuju ke Ocean Zones
    let goingToZones = window.location.hash === "#ocean-zones";

    document.querySelectorAll('a[href="#ocean-zones"]').forEach((link) => {
        link.addEventListener("click", () => {
            goingToZones = true;
            updateNav();
        });
    });

    // kalau user scroll sendiri, ikut posisi scroll semula
    ["wheel", "touchstart", "keydown"].forEach((type) => {
        window.addEventListener(type, () => {
            goingToZones = false;
        });
    });

    function updateNav() {
        const box = section.getBoundingClientRect();
        const line = window.innerHeight * 0.4;
        const inZones = box.top <= line && box.bottom > line;

        if (inZones) goingToZones = false;
        const showZones = inZones || goingToZones;

        zoneLink.classList.toggle("active", showZones);
        homeLink.classList.toggle("active", !showZones);
    }

    window.addEventListener("scroll", updateNav);
    window.addEventListener("resize", updateNav);
    window.addEventListener("load", updateNav);
    updateNav();
})();
