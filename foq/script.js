// --- Custom Page Loader Logic ---
window.addEventListener('load', () => {
    const loader = document.getElementById('page-loader');
    const loaderText = document.getElementById('loader-text');
    
    // Check if the user has visited the site this session
    const hasVisited = sessionStorage.getItem('hasVisitedFOQ');

    // Prevent scrolling while the loader is active
    document.body.style.overflow = 'hidden';

    if (!hasVisited) {
        // FIRST TIME VISIT: Show the text and logo for exactly 3 seconds
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
        }, 3000); // 3000ms = 3 seconds
        
        // Save to session storage so they don't see the text again this session
        sessionStorage.setItem('hasVisitedFOQ', 'true');
        
    } else {
        // SUBSEQUENT VISITS: Hide the welcome text immediately
        loaderText.classList.add('hidden');
        
        // Fade out much faster (just using the logo as a quick load indicator)
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
        }, 800); // 800ms = 0.8 seconds
    }
}); 


document.addEventListener("DOMContentLoaded", () => {
    
    // --- Mobile Sidebar Logic ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const closeBtn = document.getElementById('close-btn');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Function to open the menu
    const openMenu = () => {
        mobileSidebar.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevents background from scrolling
    };

    // Function to close the menu
    const closeMenu = () => {
        mobileSidebar.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restores scrolling
    };

    // Event Listeners for Mobile Menu
    if (mobileToggle) {
        mobileToggle.addEventListener('click', openMenu);
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMenu);
    }
    // Clicking the dark overlay background closes the menu
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }
    // Close the menu automatically when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    // --- Services Dropdown Logic ---
    const readMoreBtns = document.querySelectorAll('.read-more-btn');

    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Find the dropdown content right above this button
            const dropdown = this.previousElementSibling;
            
            // Toggle the active class to trigger the CSS Grid animation
            dropdown.classList.toggle('active');
            
            // Update the button text based on whether it is open or closed
            if (dropdown.classList.contains('active')) {
                this.textContent = 'Read Less';
            } else {
                this.textContent = 'Read More';
            }
        });
    });


    // --- Ticker Logic (Handles multiple tickers seamlessly) ---
    const tickerTracks = document.querySelectorAll('.ticker-track');
    
    tickerTracks.forEach(track => {
        if (track) {
            const originalContent = track.innerHTML;
            track.innerHTML = originalContent + originalContent;
        }
    });


    // --- Carousel Logic ---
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
    }


    // --- Stats Randomizer Logic ---
    const stats = document.querySelectorAll('.stat-number');
    let animationTriggered = false; // Prevents the animation from running multiple times

    const animateStats = () => {
        if (animationTriggered) return;
        animationTriggered = true;

        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 3000; // 3 seconds
            const intervalTime = 40; // Update every 40ms
            let elapsed = 0;

            const timer = setInterval(() => {
                elapsed += intervalTime;
                
                if (elapsed >= duration) {
                    clearInterval(timer);
                    // Lock in the final target value with commas
                    stat.innerText = target.toLocaleString();
                } else {
                    // Generate a random number up to 1.5x the target value for the effect
                    const randomNum = Math.floor(Math.random() * (target * 1.5));
                    stat.innerText = randomNum.toLocaleString();
                }
            }, intervalTime);
        });
    };

    // Use Intersection Observer to only trigger the animation when the user scrolls to it
    const statsSection = document.querySelector('.stats-section');
    
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateStats();
            }
        }, { threshold: 0.5 }); // Triggers when 50% of the section is visible
        
        statsObserver.observe(statsSection);
    }

}); // <-- End of DOMContentLoaded (Everything must stay above this line!)