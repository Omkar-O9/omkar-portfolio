const menu = document.getElementById('menu');
const links = document.getElementById('links');
const toggle = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => toggle(!links.classList.contains('open')));
links.addEventListener('click', () => toggle(false));

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('.project').forEach(p => {
    p.hidden = btn.dataset.filter !== 'all' && p.dataset.type !== btn.dataset.filter;
  });
}));

const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  const email = document.querySelector('.email').textContent;
  try { await navigator.clipboard.writeText(email); copy.textContent = 'Email copied'; }
  catch { copy.textContent = 'Select the email above to copy'; }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Premium effects
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const add = cls => { const el = document.createElement('div'); el.className = cls; el.setAttribute('aria-hidden', 'true'); document.body.append(el); return el; };

const bar = add('progress');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
}, { passive: true });

// Moving skills strip
const skills = ['Google Ads','Meta Ads','SEO','Pabbly','MSG91','Brevo','Social media creatives','UI/UX','Landing pages','Blogs']
  .map(s => `<span>${s}</span><span>✦</span>`).join('');
document.getElementById('results').insertAdjacentHTML('beforebegin', `<div class="marquee" aria-hidden="true"><div>${skills}${skills}</div></div>`);

if (!calm && 'IntersectionObserver' in window) {
  // Count-up numbers
  const count = el => {
    const text = el.textContent, target = +text.replace(/[^\d]/g, ''), start = performance.now();
    const tick = now => {
      const t = Math.min((now - start) / 1600, 1);
      const value = Math.round(target * (1 - Math.pow(1 - t, 3))).toLocaleString('en-IN');
      el.textContent = t < 1 ? text.replace(/[\d,]+/, value) : text;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Scroll reveal
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('dd').forEach(dd => { if (e.target.matches('.stats')) count(dd); });
    seen.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll('.results > div, .stats, .auto li, .project, .tiles figure, .cols > *, .contact > *')
    .forEach(el => { el.classList.add('reveal'); seen.observe(el); });
}

if (!calm && fine) {
  const glow = add('glow');
  addEventListener('pointermove', e => glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`);

  const follow = (selector, move) => document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      move(el, (e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; el.style.translate = ''; });
  });
  follow('.shot', (el, x, y) => el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`);
  follow('.btn', (el, x, y) => el.style.translate = `${x * 10}px ${y * 8}px`);
}
