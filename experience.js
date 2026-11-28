const particleField = document.getElementById("blueParticles");

if (particleField) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particleCount = reducedMotion ? 8 : 24;

    for (let index = 0; index < particleCount; index += 1) {
        const particle = document.createElement("span");
        particle.className = "blue-particle";
        particle.style.setProperty("--particle-x", `${Math.random() * 100}%`);
        particle.style.setProperty("--particle-y", `${Math.random() * 100}%`);
        particle.style.setProperty("--particle-size", `${2 + Math.random() * 3}px`);
        particle.style.setProperty("--particle-opacity", `${0.2 + Math.random() * 0.3}`);
        particle.style.setProperty("--particle-duration", `${8 + Math.random() * 10}s`);
        particle.style.setProperty("--particle-delay", `${Math.random() * -14}s`);
        particle.style.setProperty("--particle-drift", `${Math.round(Math.random() * 48 - 24)}px`);
        particleField.appendChild(particle);
    }
}

document.documentElement.classList.add("motion-ready");

const revealSections = document.querySelectorAll(".reveal-section");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-in-view");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealSections.forEach(function(section) {
        sectionObserver.observe(section);
    });
} else {
    revealSections.forEach(function(section) {
        section.classList.add("is-in-view");
    });
}

const envelopeButton = document.getElementById("envelopeButton");
const loveLetter = document.getElementById("loveLetter");
const envelopeHint = document.getElementById("envelopeHint");

if (envelopeButton && loveLetter && envelopeHint) {
    envelopeButton.addEventListener("click", function() {
        if (envelopeButton.getAttribute("aria-expanded") === "true") {
            return;
        }

        envelopeButton.classList.add("is-open");
        envelopeButton.setAttribute("aria-expanded", "true");
        envelopeButton.setAttribute("aria-label", "Your letter is open");
        envelopeHint.textContent = "A letter, written with affection.";
        loveLetter.hidden = false;
        loveLetter.setAttribute("aria-hidden", "false");
        loveLetter.classList.add("is-visible");

        window.setTimeout(function() {
            loveLetter.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                block: "center"
            });
        }, 500);
    });
}

const appreciationNotes = [
    "You deserve tenderness simply because you are you.",
    "Your thoughts and feelings deserve patience, care, and room to be heard.",
    "You deserve to be celebrated in ordinary moments, not only on special days.",
    "The little things that make you uniquely you are worth noticing and valuing.",
    "You deserve the freedom to grow at your own pace, in your own way.",
    "Your hopes and dreams are worthy of encouragement and room to unfold.",
    "You are allowed to rest; your worth is never measured by how much you do.",
    "You deserve honesty, respect, and kindness in every connection.",
    "Your smile matters, and so do the days when smiling takes a little more effort.",
    "Your presence can mean more to others than you may ever get to see."
];

const starButtons = document.querySelectorAll(".appreciation-star");
const starMessage = document.getElementById("starMessage");
const starMessageText = starMessage && starMessage.querySelector("p");

if (starMessage && starMessageText) {
    starButtons.forEach(function(star, index) {
        star.addEventListener("click", function() {
            starButtons.forEach(function(button) {
                const isSelected = button === star;
                button.classList.toggle("is-selected", isSelected);
                button.setAttribute("aria-pressed", String(isSelected));
            });

            starMessage.classList.remove("is-visible");
            starMessage.classList.add("is-changing");

            window.requestAnimationFrame(function() {
                starMessageText.textContent = appreciationNotes[index];
                starMessage.classList.remove("is-changing");
                starMessage.classList.add("is-visible");
            });
        });
    });
}
