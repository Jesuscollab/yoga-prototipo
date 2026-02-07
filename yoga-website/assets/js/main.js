// ===============================
// CARGA DE TARJETAS 
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("classes-container");

    if (container) {
        fetch("../components/card-class.html")
            .then(res => res.text())
            .then(card => {
                container.innerHTML = card + card + card;
            });
    }

    // ===============================
    // VALIDACIÓN DEL FORMULARIO
    // ===============================
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const lang = localStorage.getItem("language") || "en";

            const errors = {
                name: translations[lang]["error_name"],
                email: translations[lang]["error_email"],
                message: translations[lang]["error_message"]
            };

            let valid = true;

            ["name", "email", "message"].forEach(field => {
                const input = document.getElementById(field);
                const errorBox = document.querySelector(`[data-error-for="${field}"]`);

                input.classList.remove("error");
                errorBox.style.display = "none";

                if (!input.value.trim()) {
                    input.classList.add("error");
                    errorBox.textContent = errors[field];
                    errorBox.style.display = "block";
                    valid = false;
                }

                if (field === "email" && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        input.classList.add("error");
                        errorBox.textContent = errors.email;
                        errorBox.style.display = "block";
                        valid = false;
                    }
                }
            });

            if (!valid) return;

            const modal = document.getElementById("successModal");
            modal.style.display = "flex";

            form.reset();
        });
    }

    // ===============================
    // CERRAR MODAL
    // ===============================
    const closeModal = document.getElementById("closeModal");
    const modal = document.getElementById("successModal");

    if (closeModal && modal) {
        closeModal.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }
});

// ===============================
// SOMBRA DEL NAVBAR AL HACER SCROLL
// ===============================
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 20) {
        navbar.classList.add("navbar-shadow");
    } else {
        navbar.classList.remove("navbar-shadow");
    }
});

/* ============================
   EFECTO SCROLL GLOBAL
============================ */

const revealImages = document.querySelectorAll(".reveal-img");

const observerGlobal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
        }
    });
}, { threshold: 0.3 });

revealImages.forEach(img => observerGlobal.observe(img));

/* ============================
   LIGHTBOX GLOBAL
============================ */

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

revealImages.forEach(img => {
    img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightbox.classList.add("active");
    });
});

if (lightbox) {
    lightbox.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
}