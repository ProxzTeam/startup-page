import { getTranslation } from "./translations.js";
import translations from "./translations.js";

class LanguageManager {
  constructor() {
    this.currentLanguage = this.initLanguage();
    this.init();
  }

  initLanguage() {
    // Intentar cargar del localStorage
    const savedLanguage = localStorage.getItem("trace-language");
    if (savedLanguage) {
      return savedLanguage;
    }

    // Detectar idioma del navegador
    const browserLanguage = navigator.language?.toLowerCase().startsWith("es")
      ? "es"
      : "en";
    return browserLanguage;
  }

  init() {
    this.setUpLanguageButtons();
    this.updatePageLanguage();
  }

  setUpLanguageButtons() {
    const enBtn = document.querySelector(".language-btn.en");
    const esBtn = document.querySelector(".language-btn.es");

    if (enBtn) {
      enBtn.addEventListener("click", () => this.setLanguage("en"));
    }
    if (esBtn) {
      esBtn.addEventListener("click", () => this.setLanguage("es"));
    }

    // Establecer el botón activo
    this.updateActiveButton();
  }

  setLanguage(language) {
    if (this.currentLanguage === language) return;

    this.currentLanguage = language;
    localStorage.setItem("trace-language", language);
    this.updatePageLanguage();
    this.updateActiveButton();
  }

  updateActiveButton() {
    const enBtn = document.querySelector(".language-btn.en");
    const esBtn = document.querySelector(".language-btn.es");

    if (enBtn) {
      enBtn.classList.toggle("active", this.currentLanguage === "en");
    }
    if (esBtn) {
      esBtn.classList.toggle("active", this.currentLanguage === "es");
    }
  }

  updatePageLanguage() {
    // Actualizar elementos con data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translation = getTranslation(this.currentLanguage, key);
      el.textContent = translation;
    });

    // Actualizar atributos con data-i18n-attr
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const attrs = JSON.parse(el.getAttribute("data-i18n-attr"));
      Object.entries(attrs).forEach(([attrName, keyName]) => {
        const translation = getTranslation(this.currentLanguage, keyName);
        el.setAttribute(attrName, translation);
      });
    });

    // Actualizar el atributo lang del HTML
    document.documentElement.lang = this.currentLanguage;

    // Actualizar contenidos dinámicos (features y pricing)
    this.updateFeatures();
    this.updatePricing();
  }

  updateFeatures() {
    const featureItems = translations[this.currentLanguage].features.items;
    const tabs = document.querySelectorAll(".tab");

    tabs.forEach((tab, index) => {
      if (featureItems[index]) {
        const titleEl = tab.querySelector("h3");
        const descEl = tab.querySelector("p");

        if (titleEl) titleEl.textContent = featureItems[index].title;
        if (descEl) descEl.textContent = featureItems[index].description;
      }
    });
  }

  updatePricing() {
    const pricingPlans = translations[this.currentLanguage].pricing.plans;
    const plans = document.querySelectorAll(".plan");

    plans.forEach((plan, index) => {
      if (pricingPlans[index]) {
        const data = pricingPlans[index];

        // Actualizar nombre
        const nameEl = plan.querySelector(".nombre");
        if (nameEl) nameEl.textContent = data.name;

        // Actualizar descripción
        const descEl = plan.querySelector(".descripcion");
        if (descEl) descEl.textContent = data.description;

        // Actualizar periodo en el precio
        const periodEl = plan.querySelector(".precio span");
        if (periodEl) periodEl.textContent = data.period;

        // Actualizar features
        const listItems = plan.querySelectorAll(".lista li");
        listItems.forEach((li, featureIndex) => {
          if (data.features[featureIndex]) {
            const textNode = li.childNodes[li.childNodes.length - 1];
            if (textNode) {
              textNode.textContent = data.features[featureIndex];
            }
          }
        });

        // Actualizar botón CTA
        const btnEl = plan.querySelector(".boton");
        if (btnEl) btnEl.textContent = data.cta;
      }
    });
  }

  getLanguage() {
    return this.currentLanguage;
  }
}

export default new LanguageManager();
