document.addEventListener('DOMContentLoaded', () => {
  function openVideoOverlay(videoUrl) {
    const autoplayUrl = videoUrl.includes('?') ? `${videoUrl}&autoplay=1` : `${videoUrl}?autoplay=1`;
    
    const overlay = document.createElement('div');
    overlay.classList.add('video-overlay');
    overlay.innerHTML = `
      <div class="video-wrapper">
        <iframe src="${autoplayUrl}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
        <a href="#" class="lightbox-close close-video">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="mask0_2183_2359" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#D9D9D9"/>
          </mask>
          <g mask="url(#mask0_2183_2359)">
          <path d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z" fill="#F4BD63"/>
          </g>
          </svg>
        </a>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    const closeBtn = overlay.querySelector('.close-video');
    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });
  }

  document.querySelectorAll('.video-thumbnail').forEach(thumb => {
    thumb.addEventListener('click', () => {
      openVideoOverlay(thumb.dataset.videoUrl);
    });
  });

  document.querySelectorAll('.watch-video').forEach(btn => {
    btn.addEventListener('click', () => {
      openVideoOverlay(btn.dataset.videoUrl);
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const images = Array.from(document.querySelectorAll('.vehicle-item a.lightbox'));
  let currentIndex = 0;
  let overlay, imgElement;

  function openLightbox(index) {
    currentIndex = index;
    const src = images[currentIndex].getAttribute('href');
    document.body.style.overflow = 'hidden';

    overlay = document.createElement('div');
    overlay.classList.add('lightbox-overlay');
    overlay.innerHTML = `
      <div class="lightbox-content">
        <a href="#" class="lightbox-close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="mask0_2183_2359" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#D9D9D9"/>
          </mask>
          <g mask="url(#mask0_2183_2359)">
          <path d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z" fill="#F4BD63"/>
          </g>
          </svg>
        </a>
        <div class="lightbox-btns">
          <a href="#" class="lightbox-prev">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="mask0_2183_2343" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect x="24" y="24" width="24" height="24" transform="rotate(-180 24 24)" fill="#D9D9D9"/>
            </mask>
            <g mask="url(#mask0_2183_2343)">
            <path d="M7.825 11L20 11L20 13L7.825 13L13.425 18.6L12 20L4 12L12 4L13.425 5.4L7.825 11Z" fill="#F4BD63"/>
            </g>
            </svg>
          </a>
          <a href="#" class="lightbox-next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="mask0_2183_2353" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#D9D9D9"/>
            </mask>
            <g mask="url(#mask0_2183_2353)">
            <path d="M16.175 13H4V11H16.175L10.575 5.4L12 4L20 12L12 20L10.575 18.6L16.175 13Z" fill="#F4BD63"/>
            </g>
            </svg>
          </a>
        </div>
        <img src="${src}" alt="">
      </div>
    `;
    document.body.appendChild(overlay);

    imgElement = overlay.querySelector('img:last-of-type');

    overlay.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    overlay.querySelector('.lightbox-prev').addEventListener('click', prevImage);
    overlay.querySelector('.lightbox-next').addEventListener('click', nextImage);
    overlay.addEventListener('click', e => { if(e.target === overlay) closeLightbox(); });

    document.addEventListener('keydown', keyHandler);
  }

  function showImage(index) {
    if(index < 0) index = images.length - 1;
    if(index >= images.length) index = 0;
    currentIndex = index;
    imgElement.src = images[currentIndex].getAttribute('href');
  }

  function nextImage() { showImage(currentIndex + 1); }
  function prevImage() { showImage(currentIndex - 1); }

  function closeLightbox() {
    if(overlay) overlay.remove();
    document.body.style.overflow = '';
    document.removeEventListener('keydown', keyHandler);
  }

  function keyHandler(e) {
    if(!overlay) return;
    if(e.key === 'ArrowRight') nextImage();
    if(e.key === 'ArrowLeft') prevImage();
    if(e.key === 'Escape') closeLightbox();
  }

  images.forEach((link, index) => {
    link.addEventListener('click', e => {
      e.preventDefault();
      openLightbox(index);
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const showMoreBtn = document.querySelector('.vehicle-gallery-buttons .show-more');
  const galleryItems = document.querySelectorAll('.vehicle-gallery .vehicle-item.hidden');

  if (!showMoreBtn || galleryItems.length === 0) return;

  let expanded = false;

  showMoreBtn.addEventListener('click', () => {
    expanded = !expanded;

    galleryItems.forEach(item => {
      item.classList.toggle('hidden', !expanded);
    });

    showMoreBtn.textContent = expanded ? 'Show Less' : 'Show More';
  });
});
