window.addEventListener('load', () => {
    
    // --- Custom Page Loader Logic ---
    const loader = document.getElementById('page-loader');
    const loaderText = document.getElementById('loader-text');
    
    // Check if the user has visited the site this session
    const hasVisited = sessionStorage.getItem('hasVisitedFOQ');

    document.body.style.overflow = 'hidden';

    if (!hasVisited) {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 3000); 
        
        sessionStorage.setItem('hasVisitedFOQ', 'true');
        
    } else {
        if(loaderText) {
            loaderText.classList.add('hidden');
        }
        
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 800); 
    }
});

document.addEventListener("DOMContentLoaded", () => {
    
    // --- Mobile Sidebar Logic ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const closeBtn = document.getElementById('close-btn');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openMenu = () => {
        mobileSidebar.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        mobileSidebar.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (mobileToggle) mobileToggle.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
});

// --- Ticker Logic for Sub-pages ---
    const tickerTracks = document.querySelectorAll('.ticker-track');
    
    tickerTracks.forEach(track => {
        if (track) {
            const originalContent = track.innerHTML;
            track.innerHTML = originalContent + originalContent;
        }
    });






    // --- Carousel Logic for Testimonials ---
    const track = document.getElementById('testimonial-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn && nextBtn && track) {
        nextBtn.addEventListener('click', () => {
            // Scroll right by exactly one slide width
            track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
        });
        prevBtn.addEventListener('click', () => {
            // Scroll left by exactly one slide width
            track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
        });





        const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.individual-testimony');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

function showSlide(idx) {
  if (idx < 0) {
    index = slides.length - 1; // wrap to last
  } else if (idx >= slides.length) {
    index = 0; // wrap to first
  } else {
    index = idx;
  }

  // move track
  track.style.transform = `translateX(-${index * 100}%)`;
}

// Button clicks
prevBtn.addEventListener('click', () => showSlide(index - 1));
nextBtn.addEventListener('click', () => showSlide(index + 1));




    }

    