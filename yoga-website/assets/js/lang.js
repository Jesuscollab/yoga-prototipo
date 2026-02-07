// Cambiar idioma y actualizar textos
function setLanguage(lang) {
    // Guardar idioma seleccionado
    localStorage.setItem("language", lang);

    fetch(`../lang/${lang}.json`)
        .then(res => res.json())
        .then(data => {
            // Guardamos traducciones globalmente para validación del formulario
            window.translations = window.translations || {};
            window.translations[lang] = data;

            document.querySelectorAll("[data-lang]").forEach(el => {
                const key = el.getAttribute("data-lang");
                el.textContent = data[key];
            });
        });

    // Actualizar selector
    syncLanguageSelector();
}

// Cargar idioma guardado
function loadSavedLanguage() {
    let saved = localStorage.getItem("language");

    if (!saved) {
        saved = "en";
        localStorage.setItem("language", "en");
    }

    setLanguage(saved);
}

// Sincronizar el selector con el idioma guardado
function syncLanguageSelector() {
    const savedLang = localStorage.getItem("language") || "en";
    const selector = document.querySelector("select");

    if (selector) {
        selector.value = savedLang;
    }
}
