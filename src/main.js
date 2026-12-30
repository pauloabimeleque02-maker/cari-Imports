/**
 * src/main.js
 * Orquestração, renderização e interatividade do site.
 */

import { SITE_CONFIG } from "./config.js";
import {
  renderHeader,
  renderServiceCard,
  renderDeviceCard,
  renderDifferentialCard,
  renderStepCard,
  renderReviewCard,
  renderReviewsEmptyState,
  renderFooter,
  getIcon
} from "../components/components.js";

function buildWhatsappUrl(message) {
  const digits = String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

function applyThemeVariables() {
  const root = document.documentElement;
  const { theme } = SITE_CONFIG;
  root.style.setProperty("--bg-primary", theme.bgPrimary);
  root.style.setProperty("--bg-secondary", theme.bgSecondary);
  root.style.setProperty("--bg-card", theme.bgCard);
  root.style.setProperty("--accent-blue", theme.accentBlue);
  root.style.setProperty("--accent-cyan", theme.accentCyan);
  if (theme.accentGold) root.style.setProperty("--accent-gold", theme.accentGold);
  if (theme.accentMetal) root.style.setProperty("--accent-metal", theme.accentMetal);
  root.style.setProperty("--text-primary", theme.textPrimary);
  root.style.setProperty("--text-secondary", theme.textSecondary);
}

function renderDynamicSections() {
  const headerRoot = document.getElementById("header-root");
  const footerRoot = document.getElementById("footer-root");
  if (headerRoot) headerRoot.innerHTML = renderHeader(SITE_CONFIG);
  if (footerRoot) footerRoot.innerHTML = renderFooter(SITE_CONFIG);

  const heroWhatsappBtn = document.getElementById("hero-whatsapp-btn");
  if (heroWhatsappBtn) {
    heroWhatsappBtn.href = buildWhatsappUrl(SITE_CONFIG.defaultWhatsappMessage);
  }

  const heroImg = document.getElementById("hero-device-img");
  if (heroImg) {
    const { images } = SITE_CONFIG;
    heroImg.src = images.iphone || images.headset || images.phoneSemFio || images.logo;
  }

  const servicesGrid = document.getElementById("services-grid");
  if (servicesGrid) {
    servicesGrid.innerHTML = SITE_CONFIG.services.map(renderServiceCard).join("");
  }

  const devicesGrid = document.getElementById("devices-grid");
  if (devicesGrid) {
    devicesGrid.innerHTML = SITE_CONFIG.devices
      .map((device) => renderDeviceCard(device, SITE_CONFIG.images))
      .join("");
  }

  const aboutTitle = document.getElementById("about-title");
  const aboutParagraphs = document.getElementById("about-paragraphs");
  const aboutHighlights = document.getElementById("about-highlights");
  if (aboutTitle) aboutTitle.textContent = SITE_CONFIG.about.title;
  if (aboutParagraphs) {
    aboutParagraphs.innerHTML = SITE_CONFIG.about.paragraphs
      .map((text) => `<p>${text}</p>`)
      .join("");
  }
  if (aboutHighlights) {
    aboutHighlights.innerHTML = SITE_CONFIG.about.highlights
      .map(
        (item) =>
          `<li><span class="check-dot" aria-hidden="true">${getIcon("check")}</span><span>${item}</span></li>`
      )
      .join("");
  }

  const differentialsGrid = document.getElementById("differentials-grid");
  if (differentialsGrid) {
    differentialsGrid.innerHTML = SITE_CONFIG.differentials
      .map(renderDifferentialCard)
      .join("");
  }

  const stepsGrid = document.getElementById("steps-grid");
  if (stepsGrid) {
    stepsGrid.innerHTML = SITE_CONFIG.steps.map(renderStepCard).join("");
  }

  const reviewsContainer = document.getElementById("reviews-container");
  if (reviewsContainer) {
    if (Array.isArray(SITE_CONFIG.reviews) && SITE_CONFIG.reviews.length > 0) {
      reviewsContainer.innerHTML = `<div class="reviews-grid">${SITE_CONFIG.reviews
        .map(renderReviewCard)
        .join("")}</div>`;
    } else {
      reviewsContainer.innerHTML = renderReviewsEmptyState();
    }
  }

  const contactDetails = document.getElementById("contact-details");
  if (contactDetails) {
    contactDetails.innerHTML = `
      <a href="${buildWhatsappUrl(SITE_CONFIG.defaultWhatsappMessage)}" target="_blank" rel="noopener noreferrer" class="contact-item">
        <span class="contact-icon">${getIcon("whatsapp")}</span>
        <div>
          <strong>WhatsApp</strong>
          <span>${SITE_CONFIG.whatsappDisplay}</span>
        </div>
      </a>
      <a href="${SITE_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer" class="contact-item">
        <span class="contact-icon">${getIcon("instagram")}</span>
        <div>
          <strong>Instagram</strong>
          <span>${SITE_CONFIG.instagramHandle}</span>
        </div>
      </a>
      <div class="contact-item">
        <span class="contact-icon">${getIcon("mapPin")}</span>
        <div>
          <strong>Endereço</strong>
          <span>${SITE_CONFIG.address}</span>
        </div>
      </div>
      <div class="contact-item">
        <span class="contact-icon">${getIcon("clock")}</span>
        <div>
          <strong>Horário de funcionamento</strong>
          ${SITE_CONFIG.businessHours.map((h) => `<span>${h}</span>`).join("")}
        </div>
      </div>
    `;
  }

  const serviceSelect = document.getElementById("service");
  if (serviceSelect) {
    SITE_CONFIG.services.forEach((service) => {
      const option = document.createElement("option");
      option.value = service.title;
      option.textContent = service.title;
      serviceSelect.appendChild(option);
    });
  }

  const mapContainer = document.getElementById("map-container");
  if (mapContainer) {
    if (SITE_CONFIG.googleMapsEmbedUrl) {
      mapContainer.innerHTML = `
        <iframe
          src="${SITE_CONFIG.googleMapsEmbedUrl}"
          title="Mapa de localização da ${SITE_CONFIG.companyName}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      `;
    } else {
      mapContainer.innerHTML = `
        <div class="map-placeholder">
          <span class="map-icon">${getIcon("mapPin")}</span>
          <strong>Mapa da Loja</strong>
          <p>${SITE_CONFIG.address}</p>
          <small>Cole a URL de incorporação do Google Maps em <code>googleMapsEmbedUrl</code> no arquivo <code>src/config.js</code>.</small>
        </div>
      `;
    }
  }

  const floatingWa = document.getElementById("floating-whatsapp");
  if (floatingWa) {
    floatingWa.href = buildWhatsappUrl(SITE_CONFIG.defaultWhatsappMessage);
    floatingWa.innerHTML = getIcon("whatsapp");
  }
}

function setupMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    toggleBtn.classList.remove("is-open");
    mobileMenu.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    toggleBtn.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900) closeMenu();
  });
}

function setupHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupServicePreselection() {
  document.querySelectorAll(".js-select-service").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const selectedService = trigger.getAttribute("data-service");
      const select = document.getElementById("service");
      if (select && selectedService) {
        select.value = selectedService;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        select.focus({ preventScroll: true });
      }
    });
  });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
  );

  elements.forEach((el) => observer.observe(el));

  requestAnimationFrame(() => {
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        el.classList.add("is-visible");
      }
    });
  });
}

function setupQuoteForm() {
  const form = document.getElementById("quote-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  const setFieldError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (input) input.classList.toggle("input-error", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const device = document.getElementById("device").value.trim();
    const service = document.getElementById("service").value.trim();
    const message = document.getElementById("message").value.trim();

    let isValid = true;

    if (name.length < 2) {
      setFieldError("name", "Informe seu nome completo.");
      isValid = false;
    } else {
      setFieldError("name", "");
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      setFieldError("phone", "Informe um telefone ou WhatsApp válido com DDD.");
      isValid = false;
    } else {
      setFieldError("phone", "");
    }

    if (!device) {
      setFieldError("device", "Selecione ou informe o equipamento.");
      isValid = false;
    } else {
      setFieldError("device", "");
    }

    if (!service) {
      setFieldError("service", "Selecione o serviço desejado.");
      isValid = false;
    } else {
      setFieldError("service", "");
    }

    if (message.length < 10) {
      setFieldError("message", "Descreva brevemente o defeito (mínimo 10 caracteres).");
      isValid = false;
    } else {
      setFieldError("message", "");
    }

    if (!isValid) {
      feedback.className = "form-feedback error";
      feedback.textContent = "Verifique os campos destacados antes de enviar.";
      return;
    }

    const formattedMessage = [
      `Olá! Gostaria de solicitar um orçamento pela *${SITE_CONFIG.companyName}*.`,
      "",
      `*Nome:* ${name}`,
      `*Telefone:* ${phone}`,
      `*Equipamento:* ${device}`,
      `*Serviço:* ${service}`,
      `*Descrição do problema:* ${message}`
    ].join("\n");

    const whatsappUrl = buildWhatsappUrl(formattedMessage);
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    feedback.className = "form-feedback success";
    feedback.innerHTML = opened
      ? "Dados validados! Abrindo o WhatsApp com sua solicitação..."
      : `Dados validados! Se o WhatsApp não abrir, <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">clique aqui para enviar</a>.`;
  });
}

function init() {
  try {
    applyThemeVariables();
    renderDynamicSections();
    setupMobileMenu();
    setupHeaderScroll();
    setupServicePreselection();
    setupRevealAnimations();
    setupQuoteForm();
  } catch (err) {
    console.error("Erro ao inicializar o site:", err);
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", init);