/* =============================================
   MANUELA FERNÁNDEZ ABOGADA — MAIN SCRIPTS
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Navbar scroll behavior ---- */
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    var onScroll = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    requestAnimationFrame(onScroll);
  }

  /* ---- Mobile hamburger ---- */
  var hamburger = document.querySelector('.navbar__hamburger');
  var mobileNav = document.querySelector('.navbar__mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Scroll reveal animation ---- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Smooth anchor scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = anchor.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Netlify form success message ---- */
  var params = new URLSearchParams(window.location.search);
  if (params.get('enviado') === '1') {
    var msg = document.getElementById('form-success');
    if (msg) { msg.style.display = 'block'; }
  }

  /* ---- Back to top button ---- */
  var btt = document.createElement('button');
  btt.className = 'back-to-top';
  btt.setAttribute('aria-label', 'Volver arriba');
  btt.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
  document.body.appendChild(btt);

  window.addEventListener('scroll', function () {
    btt.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btt.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Contact FAB (phone + WhatsApp) ---- */
  var fab = document.createElement('div');
  fab.className = 'contact-fab';
  fab.id = 'contactFab';
  fab.innerHTML =
    '<div class="contact-fab__menu">' +
      '<a href="https://wa.me/34620402240?text=Hola%2C%20he%20visto%20tu%20web%20y%20me%20gustar%C3%ADa%20pedir%20informaci%C3%B3n%20para%20una%20primera%20consulta.%20Gracias" class="contact-fab__item contact-fab__item--wa" target="_blank" rel="noopener">' +
        '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>' +
        'WhatsApp' +
      '</a>' +
      '<a href="tel:+34620402240" class="contact-fab__item contact-fab__item--tel">' +
        '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12 19.79 19.79 0 0 1 1.92 3.4A2 2 0 0 1 3.9 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.29 6.29l1.86-1.15a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
        '620 40 22 40' +
      '</a>' +
    '</div>' +
    '<button class="contact-fab__btn" aria-label="Contactar">' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12 19.79 19.79 0 0 1 1.92 3.4A2 2 0 0 1 3.9 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.29 6.29l1.86-1.15a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
    '</button>';
  document.body.appendChild(fab);

  var fabBtn = fab.querySelector('.contact-fab__btn');
  fabBtn.addEventListener('click', function () {
    fab.classList.toggle('open');
    btt.classList.toggle('fab-hidden', fab.classList.contains('open'));
  });
  document.addEventListener('click', function (e) {
    if (!fab.contains(e.target)) {
      fab.classList.remove('open');
      btt.classList.remove('fab-hidden');
    }
  });

  /* ---- Cookie banner ---- */
  initCookieBanner();

  /* ---- Hide floating buttons when footer is visible ---- */
  var footer = document.querySelector('.footer');
  if (footer && 'IntersectionObserver' in window) {
    var footerObserver = new IntersectionObserver(function (entries) {
      var atBottom = entries[0].isIntersecting;
      document.querySelectorAll('.contact-fab, .cookie-settings-btn, .back-to-top').forEach(function (el) {
        el.classList.toggle('near-footer', atBottom);
      });
      if (atBottom) {
        fab.classList.remove('open');
        btt.classList.remove('fab-hidden');
      }
    }, { threshold: 0 });
    footerObserver.observe(footer);
  }
});

/* =============================================
   COOKIE BANNER
   ============================================= */
function initCookieBanner() {
  var existing = localStorage.getItem('cookies_accepted');

  // Read saved prefs to pre-fill toggles
  var savedAnalytics = true;
  var savedPrefs = true;
  if (existing) {
    try {
      var parsed = JSON.parse(existing);
      savedAnalytics = parsed.analytics !== false;
      savedPrefs = parsed.prefs !== false;
    } catch (e) {
      savedAnalytics = existing === 'all';
      savedPrefs = existing === 'all';
    }
  }

  var modalHTML =
    '<div class="cookie-modal">' +
      '<h3>Configuración de cookies</h3>' +
      '<p>Selecciona qué categorías de cookies quieres permitir. Las cookies necesarias no se pueden desactivar porque son imprescindibles para el funcionamiento del sitio.</p>' +
      '<div class="cookie-toggle-group">' +
        '<div class="cookie-toggle-item">' +
          '<div class="cookie-toggle-label">' +
            '<strong>Cookies necesarias</strong>' +
            '<span>Imprescindibles para el funcionamiento básico del sitio web.</span>' +
          '</div>' +
          '<label class="toggle">' +
            '<input type="checkbox" checked disabled />' +
            '<span class="toggle-slider"></span>' +
          '</label>' +
        '</div>' +
        '<div class="cookie-toggle-item">' +
          '<div class="cookie-toggle-label">' +
            '<strong>Cookies analíticas</strong>' +
            '<span>Nos ayudan a entender cómo se usa el sitio web para mejorar la experiencia.</span>' +
          '</div>' +
          '<label class="toggle">' +
            '<input type="checkbox" id="analyticsToggle" ' + (savedAnalytics ? 'checked' : '') + ' />' +
            '<span class="toggle-slider"></span>' +
          '</label>' +
        '</div>' +
        '<div class="cookie-toggle-item">' +
          '<div class="cookie-toggle-label">' +
            '<strong>Cookies de preferencias</strong>' +
            '<span>Recuerdan tus preferencias de navegación para personalizar tu experiencia.</span>' +
          '</div>' +
          '<label class="toggle">' +
            '<input type="checkbox" id="prefsToggle" ' + (savedPrefs ? 'checked' : '') + ' />' +
            '<span class="toggle-slider"></span>' +
          '</label>' +
        '</div>' +
      '</div>' +
      '<div class="cookie-modal__footer">' +
        '<button class="btn btn-outline" id="cookieModalReject">Solo esenciales</button>' +
        '<button class="btn btn-primary" id="cookieSaveConfig">Guardar preferencias</button>' +
      '</div>' +
    '</div>';

  var modal = document.createElement('div');
  modal.className = 'cookie-modal-overlay';
  modal.id = 'cookieModal';
  modal.innerHTML = modalHTML;
  document.body.appendChild(modal);

  var settingsBtn = document.createElement('button');
  settingsBtn.className = 'cookie-settings-btn';
  settingsBtn.setAttribute('aria-label', 'Gestionar cookies');
  settingsBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/></svg>';
  settingsBtn.addEventListener('click', function () { modal.classList.add('open'); });
  document.body.appendChild(settingsBtn);

  function savePrefs(value) {
    localStorage.setItem('cookies_accepted', value);
    modal.classList.remove('open');
    try {
      var parsed = JSON.parse(value);
      document.getElementById('analyticsToggle').checked = parsed.analytics !== false;
      document.getElementById('prefsToggle').checked = parsed.prefs !== false;
    } catch (e) {
      document.getElementById('analyticsToggle').checked = value === 'all';
      document.getElementById('prefsToggle').checked = value === 'all';
    }
  }

  document.getElementById('cookieModalReject').addEventListener('click', function () { savePrefs('essential'); });
  document.getElementById('cookieSaveConfig').addEventListener('click', function () {
    var analytics = document.getElementById('analyticsToggle').checked;
    var prefs = document.getElementById('prefsToggle').checked;
    savePrefs(JSON.stringify({ essential: true, analytics: analytics, prefs: prefs }));
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.classList.remove('open');
  });

  if (existing) return;

  var banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.id = 'cookieBanner';
  banner.innerHTML =
    '<div class="container cookie-banner__inner">' +
      '<span class="cookie-banner__icon">🍪</span>' +
      '<p class="cookie-banner__text">' +
        'Usamos cookies propias y de terceros para mejorar tu experiencia y analizar el tráfico. Puedes aceptarlas todas, configurarlas o rechazar las no esenciales. ' +
        '<a href="/politica-de-privacidad/#cookies">Política de cookies</a>' +
      '</p>' +
      '<div class="cookie-banner__actions">' +
        '<button class="cookie-btn cookie-btn--accept" id="cookieAccept">Aceptar todas</button>' +
        '<button class="cookie-btn cookie-btn--config" id="cookieConfig">Configurar</button>' +
        '<button class="cookie-btn cookie-btn--reject" id="cookieReject">Solo esenciales</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(banner);
  setTimeout(function () { banner.classList.add('visible'); }, 600);

  function closeBanner(value) {
    localStorage.setItem('cookies_accepted', value);
    banner.classList.remove('visible');
    setTimeout(function () { banner.remove(); }, 500);
    modal.classList.remove('open');
  }

  document.getElementById('cookieAccept').addEventListener('click', function () { closeBanner('all'); });
  document.getElementById('cookieReject').addEventListener('click', function () { closeBanner('essential'); });
  document.getElementById('cookieConfig').addEventListener('click', function () { modal.classList.add('open'); });
}
