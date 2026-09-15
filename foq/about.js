// Wait for everything (including CSS/Images) to load
window.addEventListener('load', () => {
    
    // --- Custom Page Loader Logic ---
    const loader = document.getElementById('page-loader');
    const loaderText = document.getElementById('loader-text');
    
    // Check if the user has visited the site this session
    const hasVisited = sessionStorage.getItem('hasVisitedFOQ');

    // Prevent scrolling while the loader is active
    document.body.style.overflow = 'hidden';

    if (!hasVisited) {
        // FIRST TIME VISIT: Show the text and logo for 3 seconds
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
        }, 3000); 
        
        sessionStorage.setItem('hasVisitedFOQ', 'true');
        
    } else {
        // SUBSEQUENT VISITS (e.g. they clicked from Home to About)
        // Hide the welcome text immediately so just the logo pulses
        if(loaderText) {
            loaderText.classList.add('hidden');
        }
        
        // Fade out much faster (just using the logo as a quick load indicator)
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
        }, 800); 
    }
});


// Wait for HTML to parse for interactive elements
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