/* Shared behaviour for all pages: mobile menu, image lightbox, scroll reveal. */
(function () {
  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Lightbox: any element with [data-lightbox] opens its image full size.
  // Optional attributes: data-full="big.jpg" and data-caption="..."
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt=""><div class="cap"></div>';
  document.body.appendChild(box);
  var boxImg = box.querySelector('img');
  var boxCap = box.querySelector('.cap');

  function close() { box.classList.remove('open'); boxImg.removeAttribute('src'); }
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-lightbox]');
    if (!el || el.classList.contains('is-empty')) return;
    var img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (!img) return;
    e.preventDefault();
    boxImg.src = el.getAttribute('data-full') || img.currentSrc || img.src;
    var cap = el.getAttribute('data-caption');
    if (!cap) { var fc = el.querySelector('figcaption'); cap = fc ? fc.textContent.trim() : (img.alt || ''); }
    boxCap.textContent = cap;
    box.classList.add('open');
  });

  // Reveal-on-scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
