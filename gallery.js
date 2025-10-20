document.addEventListener('DOMContentLoaded', function() {
  const tabs = document.querySelectorAll('.gallery-tab');
  const sections = document.querySelectorAll('.gallery-section');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxVid = document.getElementById('lightboxVideo');
  const closeBtn = document.querySelector('.close-lightbox');

  // Tab Switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      sections.forEach(section => {
        section.style.display = section.id === tab.dataset.target ? 'block' : 'none';
      });
    });
  });

  // Image Lightbox
  document.querySelectorAll('.image-item').forEach(item => {
    item.addEventListener('click', () => {
      lightbox.style.display = 'flex';
      lightboxImg.src = item.getAttribute('data-image');
      lightboxImg.style.display = 'block';
      lightboxVid.style.display = 'none';
    });
  });

  // Video Lightbox
  document.querySelectorAll('.video-item').forEach(item => {
    item.addEventListener('click', () => {
      lightbox.style.display = 'flex';
      lightboxVid.src = item.getAttribute('data-video') + '?autoplay=1';
      lightboxVid.style.display = 'block';
      lightboxImg.style.display = 'none';
    });
  });

  // Close Lightbox
  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxVid.src = '';
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      lightboxVid.src = '';
    }
  });
});
