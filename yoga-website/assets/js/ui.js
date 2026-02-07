document.addEventListener("DOMContentLoaded", () => {
    // Cargar NAVBAR y luego traducirlo
    loadComponent("navbar", "../components/navbar.html", () => {
        loadSavedLanguage();
    });

    // Cargar FOOTER
    loadComponent("footer", "../components/footer.html");
});

function loadComponent(id, file, callback) {
    fetch(file)
        .then(res => res.text())
        .then(html => {
            document.getElementById(id).innerHTML = html;

            // Ejecutar callback si existe
            if (callback) callback();
        });
}

// Contact form success message
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        contactSuccess.style.display = "block";
        contactForm.reset();
    });
}