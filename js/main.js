(function () {
  // Navbar scroll shadow
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // Mobile menu
  var hamburger = document.querySelector('.navbar__hamburger');
  var mobileNav = document.querySelector('.navbar__mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });
    document.addEventListener('click', function (e) {
      if (navbar && !navbar.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  // FAB
  var fab = document.getElementById('contactFab');
  var fabBtn = document.getElementById('fabBtn');
  if (fab && fabBtn) {
    fabBtn.addEventListener('click', function () {
      var isOpen = fab.classList.toggle('open');
      fabBtn.setAttribute('aria-expanded', isOpen);
    });
    document.addEventListener('click', function (e) {
      if (!fab.contains(e.target)) {
        fab.classList.remove('open');
        fabBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Netlify form success message
  var params = new URLSearchParams(window.location.search);
  if (params.get('enviado') === '1') {
    var msg = document.getElementById('form-success');
    if (msg) { msg.style.display = 'block'; }
  }
})();
