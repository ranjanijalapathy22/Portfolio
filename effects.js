const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.getElementById("home");
const wrap = document.querySelector(".arch-wrap");
const arch = wrap.querySelector(".arch");

if (!still) {
    hero.addEventListener("pointermove", e => {
        hero.style.setProperty("--mx", (e.clientX / innerWidth - .5) * 2);
        hero.style.setProperty("--my", (e.clientY / innerHeight - .5) * 2);
    });
}

function grow() {
    const top = wrap.getBoundingClientRect().top;
    const p = still ? 1 : Math.min(1, Math.max(0, 1 - top / innerHeight));
    arch.style.setProperty("--p", p);
}
addEventListener("scroll", grow, { passive: true });
grow();

// Stats around the arch, taken from the Education and Projects sections
[["7.3","CGPA at REVA University"],["83%","Higher secondary"],["87%","School"],["5","Projects"]].forEach(([n, label], i) => {
    wrap.insertAdjacentHTML("beforeend", `<div class="stat s${i + 1}">${n}<small>${label}</small></div>`);
});

// Year dial follows the education card on screen
const dial = document.createElement("div");
dial.className = "dial";
dial.textContent = "2027";
document.querySelector(".timeline").before(dial);
const years = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) dial.textContent = e.target.querySelector(".education-year").textContent.trim().slice(-4);
}), { rootMargin: "-45% 0px -45% 0px" });
document.querySelectorAll(".education-card").forEach(c => years.observe(c));

// Drag the skill bubbles
document.querySelectorAll(".skill-card").forEach(b => {
    let x = 0, y = 0, sx, sy;
    b.addEventListener("pointerdown", e => { sx = e.clientX - x; sy = e.clientY - y; b.setPointerCapture(e.pointerId); });
    b.addEventListener("pointermove", e => {
        if (!b.hasPointerCapture(e.pointerId)) return;
        x = e.clientX - sx; y = e.clientY - sy;
        b.style.translate = `${x}px ${y}px`;
    });
});
