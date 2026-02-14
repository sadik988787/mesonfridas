/**
 * JavaScript for Mesón Fridas
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Offset for sticky nav
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Booking Form Submission Handling
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data (for demonstration)
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Booking Request:', data);
            
            // Show success message
            const btn = bookingForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = 'Success! Table Reserved';
            btn.style.backgroundColor = '#25D366'; // Green success
            btn.disabled = true;
            
            setTimeout(() => {
                bookingForm.reset();
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.disabled = false;
            }, 3000);
        });
    }

    // 3. Simple Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply basic animation styles and observe
    document.querySelectorAll('section > .container').forEach(container => {
        container.style.opacity = '0';
        container.style.transform = 'translateY(30px)';
        container.style.transition = 'all 0.8s ease-out';
        observer.observe(container);
    });
});
