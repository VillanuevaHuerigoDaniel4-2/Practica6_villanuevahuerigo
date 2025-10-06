document.getElementById('year').textContent = new Date().getFullYear();

const headerNav = document.querySelector('.site-header .nav');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
    const isOpen = headerNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 820) {
            headerNav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'False');
        }
    });
});


const visor = document.getElementById('visor');
const visorImg = document.getElementById('visorImg');
const btnClose = document.getElementById('closeVisor');
const btnPrev = document.getElementById('prevVisor');
const btnNext = document.getElementById('nextVisor');
const galleryImages = document.querySelectorAll('.galeria img');
let currentIndex = 0;

const showImage = (index) => {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    visorImg.src = galleryImages[currentIndex].src;
    visor.classList.add('open');
};

galleryImages.forEach((img, idx) => {
    img.addEventListener('click', () => { 
        currentIndex = idx;
        showImage(currentIndex);
    });
});

btnClose.addEventListener('click', () => visor.classList.remove('open'));

btnPrev.addEventListener('click', () => showImage(currentIndex - 1));
btnNext.addEventListener('click', () => showImage(currentIndex + 1));

document.addEventListener('keydown', (e) => {
    if (visor.classList.contains('open')) {
        if (e.key === 'Escape') {
            visor.classList.remove('open');
        } else if (e.key === 'ArrowLeft') {
            showImage(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            showImage(currentIndex + 1);
        }
    }
});
