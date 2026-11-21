// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => {
    if (e.target.tagName === 'A') links.classList.remove('open');
  });
}

// Lightbox: any element with data-gallery="a.jpg|Caption;b.jpg|Caption" opens a viewer
const box = document.querySelector('.lightbox');
if (box) {
  const img = box.querySelector('img');
  const caption = box.querySelector('.caption');
  let items = [];
  let index = 0;

  const show = i => {
    index = (i + items.length) % items.length;
    const [src, text = ''] = items[index];
    img.src = src;
    img.alt = text;
    caption.textContent = items.length > 1 ? `${text}  ·  ${index + 1} / ${items.length}` : text;
    box.querySelectorAll('.lb-prev, .lb-next').forEach(b => (b.hidden = items.length < 2));
  };

  document.querySelectorAll('[data-gallery]').forEach(el => {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    const open = () => {
      items = el.dataset.gallery.split(';').map(s => s.trim().split('|'));
      show(0);
      box.showModal();
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', e => {
    if (e.target === box || e.target.classList.contains('lightbox-inner')) box.close();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
