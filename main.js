(() => {
 const toggle = document.querySelector('.menu-toggle');
 const nav = document.querySelector('.nav-links');
 if (toggle && nav) {
   toggle.addEventListener('click', () => {
     const expanded = toggle.getAttribute('aria-expanded') === 'true';
     toggle.setAttribute('aria-expanded', String(!expanded));
     toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
     nav.classList.toggle('open', !expanded);
   });
   nav.addEventListener('click', event => {
     if (event.target.closest('a')) {
       nav.classList.remove('open');
       toggle.setAttribute('aria-expanded', 'false');
       toggle.setAttribute('aria-label', 'Open navigation');
     }
   });
 }
 document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
