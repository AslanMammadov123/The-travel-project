document.addEventListener('DOMContentLoaded', () => {
    // Navigation Scroll Effect
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('bg-black/90', 'backdrop-blur-md', 'border-white/10', 'py-4');
            nav.classList.remove('py-6', 'border-transparent');
        } else {
            nav.classList.remove('bg-black/90', 'backdrop-blur-md', 'border-white/10', 'py-4');
            nav.classList.add('py-6', 'border-transparent');
        }
    });

    // Staggered Reveal Animations
    const revealElements = document.querySelectorAll('.reveal-stagger');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-8');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        // Set initial state
        el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-1000');
        revealObserver.observe(el);
    });

    // Video Hover Playback Logic (Reel Cards)
    // The hero video plays automatically, but reel cards play on hover to simulate "kinetic luxury" without crashing browser performance
    const reelCards = document.querySelectorAll('.reel-card');
    
    reelCards.forEach(card => {
        const video = card.querySelector('video');
        if(video) {
            // Remove autoplay attribute if it exists, ensure it's paused initially
            video.removeAttribute('autoplay');
            video.pause();

            card.addEventListener('mouseenter', () => {
                video.play().catch(e => console.log("Autoplay prevented:", e));
            });

            card.addEventListener('mouseleave', () => {
                video.pause();
            });
        }
    });

    // Glassmorphic Booking Tabs Logic
    const bookingTabs = document.querySelectorAll('.booking-tab');
    const bookingForms = document.querySelectorAll('.booking-form');

    bookingTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Reset all tabs
            bookingTabs.forEach(t => {
                t.classList.remove('border-gold', 'text-gold');
                t.classList.add('border-transparent', 'text-white/50');
            });

            // Activate clicked tab
            tab.classList.remove('border-transparent', 'text-white/50');
            tab.classList.add('border-gold', 'text-gold');

            // Hide all forms
            bookingForms.forEach(form => {
                form.classList.remove('opacity-100', 'z-10');
                form.classList.add('opacity-0', 'z-0', 'pointer-events-none');
            });

            // Show target form
            const targetId = tab.getAttribute('data-target');
            const targetForm = document.getElementById(targetId);
            if (targetForm) {
                targetForm.classList.remove('opacity-0', 'z-0', 'pointer-events-none');
                targetForm.classList.add('opacity-100', 'z-10');
            }
        });
    });
});
