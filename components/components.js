/**
 * components/components.js
 * Componentes reutilizáveis em JavaScript puro.
 */

const ICONS = {
  smartphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 18h.01"/></svg>`,
  screen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M8 9l3 3-2 2"/></svg>`,
  battery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M11 9.5L8.5 12h4L10 14.5"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l-.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zM12.07 21.8a9.88 9.88 0 0 1-5.04-1.38l-.36-.22-3.74.98 1-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
};

export function getIcon(name) {
  return ICONS[name] || ICONS.settings;
}

export function buildButton({ text, href = "#contato", variant = "primary", icon = "", extraClass = "", dataAttr = "" }) {
  const iconHtml = icon ? `<span class="btn-icon">${getIcon(icon)}</span>` : "";
  const isExternal = href.startsWith("http");
  const targetAttrs = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
  return `
    <a href="${href}" class="btn btn-${variant} ${extraClass}" ${targetAttrs} ${dataAttr}>
      ${iconHtml}
      <span>${text}</span>
    </a>
  `;
}

export function renderHeader(config) {
  return `
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a href="#inicio" class="brand" aria-label="${config.companyName} - Ir para o início">
          <img
            src="${config.images.logo}"
            alt="Logo ${config.companyName}"
            class="brand-logo"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
          />
          <span class="brand-fallback" style="display:none;" aria-hidden="true">${config.shortName.slice(0, 2).toUpperCase()}</span>
          <span class="brand-text">
            <strong>${config.companyName}</strong>
            <small>Assistência Técnica</small>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Navegação principal">
          <a href="#inicio" class="nav-link">Início</a>
          <a href="#servicos" class="nav-link">Serviços</a>
          <a href="#sobre" class="nav-link">Sobre nós</a>
          <a href="#diferenciais" class="nav-link">Diferenciais</a>
          <a href="#contato" class="nav-link">Contato</a>
        </nav>

        <div class="header-actions">
          ${buildButton({
            text: "Solicitar orçamento",
            href: "#contato",
            variant: "primary",
            extraClass: "btn-sm desktop-only-btn"
          })}

          <button
            class="menu-toggle"
            id="menu-toggle"
            aria-label="Abrir menu de navegação"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <nav class="mobile-nav" aria-label="Navegação mobile">
          <a href="#inicio" class="mobile-nav-link">Início</a>
          <a href="#servicos" class="mobile-nav-link">Serviços</a>
          <a href="#equipamentos" class="mobile-nav-link">Equipamentos</a>
          <a href="#sobre" class="mobile-nav-link">Sobre nós</a>
          <a href="#diferenciais" class="mobile-nav-link">Diferenciais</a>
          <a href="#contato" class="mobile-nav-link">Contato</a>
          ${buildButton({
            text: "Solicitar orçamento",
            href: "#contato",
            variant: "primary",
            extraClass: "btn-block"
          })}
        </nav>
      </div>
    </header>
  `;
}

export function renderServiceCard(service) {
  return `
    <article class="service-card reveal">
      <div class="service-icon" aria-hidden="true">
        ${getIcon(service.icon)}
      </div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <a
        href="#contato"
        class="service-cta js-select-service"
        data-service="${service.title}"
        aria-label="Solicitar orçamento para ${service.title}"
      >
        <span>Solicitar orçamento</span>
        <span class="cta-arrow">${getIcon("arrowRight")}</span>
      </a>
    </article>
  `;
}

export function renderDeviceCard(device, images) {
  const imgSrc = images[device.imageKey] || images.iphone || images.headset || images.phoneSemFio;
  return `
    <article class="device-card reveal">
      <div class="device-media">
        <img
          src="${imgSrc}"
          alt="${device.alt}"
          loading="lazy"
          onerror="this.parentElement.classList.add('media-fallback');"
        />
      </div>
      <div class="device-info">
        <h3>${device.name}</h3>
        <p>${device.description}</p>
      </div>
    </article>
  `;
}

export function renderDifferentialCard(item) {
  return `
    <article class="diff-card reveal">
      <div class="diff-icon" aria-hidden="true">
        ${getIcon(item.icon)}
      </div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `;
}

export function renderStepCard(step) {
  return `
    <article class="step-card reveal">
      <span class="step-number">${step.number}</span>
      <h3>${step.title}</h3>
      <p>${step.description}</p>
    </article>
  `;
}

export function renderReviewCard(review) {
  return `
    <article class="review-card reveal">
      <div class="review-header">
        <strong>${review.author}</strong>
        <span class="review-rating">${review.rating}/5</span>
      </div>
      <p>${review.comment}</p>
    </article>
  `;
}

export function renderReviewsEmptyState() {
  return `
    <div class="reviews-placeholder reveal">
      <div class="placeholder-icon" aria-hidden="true">
        ${getIcon("star")}
      </div>
      <h3>Espaço reservado para avaliações reais</h3>
      <p>
        Adicione feedbacks reais em <code>reviews</code> dentro de <code>src/config.js</code>
        para exibi-los automaticamente aqui.
      </p>
      <div class="placeholder-slots" aria-hidden="true">
        <div class="slot-card">
          <div class="slot-line w-40"></div>
          <div class="slot-line w-100"></div>
          <div class="slot-line w-80"></div>
        </div>
        <div class="slot-card">
          <div class="slot-line w-40"></div>
          <div class="slot-line w-100"></div>
          <div class="slot-line w-70"></div>
        </div>
        <div class="slot-card">
          <div class="slot-line w-40"></div>
          <div class="slot-line w-90"></div>
          <div class="slot-line w-60"></div>
        </div>
      </div>
    </div>
  `;
}

export function renderFooter(config) {
  const currentYear = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="#inicio" class="brand">
            <img
              src="${config.images.logo}"
              alt="Logo ${config.companyName}"
              class="brand-logo"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
            />
            <span class="brand-fallback" style="display:none;" aria-hidden="true">${config.shortName.slice(0, 2).toUpperCase()}</span>
            <span class="brand-text">
              <strong>${config.companyName}</strong>
              <small>Assistência Técnica</small>
            </span>
          </a>
          <p>${config.description}</p>
        </div>

        <div class="footer-col">
          <h4>Navegação</h4>
          <ul>
            <li><a href="#inicio">Início</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#equipamentos">Equipamentos</a></li>
            <li><a href="#sobre">Sobre nós</a></li>
            <li><a href="#diferenciais">Diferenciais</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Contato</h4>
          <ul>
            <li>${config.whatsappDisplay}</li>
            <li>${config.email}</li>
            <li>${config.address}</li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Redes Sociais</h4>
          <div class="footer-socials">
            <a href="${config.instagramUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram da empresa">
              ${getIcon("instagram")}
              <span>${config.instagramHandle}</span>
            </a>
            <a href="https://wa.me/${config.whatsappNumber.replace(/\D/g, "")}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da empresa">
              ${getIcon("whatsapp")}
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <p>&copy; ${currentYear} ${config.companyName}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  `;
}