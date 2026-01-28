const menuBtn = document.querySelector(".menu");
const closeBtn = document.querySelector(".close-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", (e) => {
    e.preventDefault();

    nav.classList.add("display");

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
});

closeBtn.addEventListener("click", (e) => {
    e.preventDefault();

    nav.classList.remove("display");

    window.removeEventListener("wheel", preventScroll, { passive: false });
    window.removeEventListener("touchmove", preventScroll, { passive: false });
});

function preventScroll(e) {
    e.preventDefault();
}
