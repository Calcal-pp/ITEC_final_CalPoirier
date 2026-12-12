
const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector("#sidebar");
const header = document.querySelector(".header");
const currentPage = new URL(window.location.href);
currentPage.hash = "";

const setMobileHeaderHeight = () => {
    document.documentElement.style.setProperty("--mobile-header-height", `${header.offsetHeight}px`);
};

setMobileHeaderHeight();
window.addEventListener("resize", setMobileHeaderHeight);

sidebar.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");

    if (!href || href.startsWith("#")) {
        return;
    }

    const linkPage = new URL(href, window.location.href);
    if (linkPage.pathname === currentPage.pathname) {
        link.setAttribute("aria-current", "page");
        const group = link.closest(".sidebar-group");
        if (group) {
            group.open = true;
        }
    }
});

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    sidebar.classList.toggle("is-open", !isOpen);
});

sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        sidebar.classList.remove("is-open");
    });
});
