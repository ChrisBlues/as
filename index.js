burger = document.querySelector('.burger');
navbarItems = document.querySelector('.nav-items');
nav = document.querySelector('.sec');

burger.addEventListener('click', () => {
    navbarItems.classList.toggle('h-class')
    nav.classList.toggle('v-class')
});


// Pour activer Lightbox
 const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.close');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));

  let currentIndex = 0;

  function showImage(index) {
    const img = triggers[index];
    lightboxImg.src = img.getAttribute('data-full');
    lightboxImg.alt = img.alt;
    lightbox.style.display = 'flex';
    currentIndex = index;
  }

  triggers.forEach((img, index) => {
    img.addEventListener('click', () => showImage(index));
  });

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  });


  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + triggers.length) % triggers.length;
    showImage(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % triggers.length;
    showImage(currentIndex);
  });

  lightboxImg.addEventListener('click', () => {
  lightbox.style.display = 'none';
  lightboxImg.src = '';
});


// Détection du bas de page pour les remerciements au concepteur
window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  const footer = document.getElementById('thank-you-footer');

  if (scrollPosition >= pageHeight - 50) {
    footer.classList.add('visible');
  } else {
    footer.classList.remove('visible');
  }
});
