// Kliente 360 — main script
// Mobile nav + form simples.
// (Idioma é tratado em assets/js/i18n.js)

(() => {
  // -------- Mobile nav --------
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    const close = () => {
      menu.dataset.open = 'false';
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    const open = () => {
      menu.dataset.open = 'true';
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    toggle.addEventListener('click', () => {
      menu.dataset.open === 'true' ? close() : open();
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.dataset.open === 'true') close();
    });
  }

  // -------- Blog filter (listagens /blog/, /blog/en/, /blog/es/) --------
  // Pilar (sf/data/ai) = exclusivo entre si. "Estudos" = toggle ortogonal
  // que combina com qualquer pilar. "Todos" = limpa tudo.
  const filterButtons = document.querySelectorAll('.blog-filter button');
  if (filterButtons.length) {
    const PILLARS = ['sf', 'data', 'ai'];
    let selPillar = null;
    let selEstudo = false;

    const apply = () => {
      filterButtons.forEach(b => {
        const f = b.dataset.filter;
        let pressed;
        if (f === 'all')         pressed = !selPillar && !selEstudo;
        else if (f === 'estudo') pressed = selEstudo;
        else                     pressed = selPillar === f;
        b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      });
      document.querySelectorAll('.post-card').forEach(card => {
        const pilarOk  = !selPillar || card.dataset.pillar === selPillar;
        const estudoOk = !selEstudo || card.dataset.type === 'estudo';
        card.dataset.hidden = (pilarOk && estudoOk) ? 'false' : 'true';
      });
    };

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        if (f === 'all') {
          selPillar = null; selEstudo = false;
        } else if (f === 'estudo') {
          selEstudo = !selEstudo;
        } else if (PILLARS.includes(f)) {
          selPillar = (selPillar === f) ? null : f;
        }
        apply();
      });
    });
  }

  // -------- Form (POST pra /.netlify/functions/contact) --------
  const form = document.querySelector('form.form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('.submit');
      const original = btn.textContent;
      const sentMsg  = btn.dataset.sent || 'Enviado — em breve respondemos';
      const errorMsg = btn.dataset.error || 'Erro ao enviar — tente novamente';
      btn.disabled = true;
      btn.textContent = '…';
      try {
        const data = Object.fromEntries(new FormData(form));
        const res = await fetch('/.netlify/functions/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        btn.textContent = sentMsg;
        form.reset();
      } catch (err) {
        console.error('Form submit failed:', err);
        btn.textContent = errorMsg;
      }
      setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 4000);
    });
  }
})();
