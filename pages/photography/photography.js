// Gallery lightbox: click an image to see it large, close with the button, a click or Escape.
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  if (!box) return;

  const open = (item) => {
    img.src = item.dataset.full;
    img.alt = item.dataset.caption;
    caption.textContent = item.dataset.caption;
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    box.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery__item').forEach(item => item.addEventListener('click', () => open(item)));
  box.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
});
