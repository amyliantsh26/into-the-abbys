// Menu telefon untuk semua page
document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-nav .menu-toggle")) return;
    event.stopPropagation();
    document.querySelector(".site-nav .nav-links").classList.toggle("nav-open");
}, true);
