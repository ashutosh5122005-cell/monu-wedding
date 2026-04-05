// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});



// RSVP Form Submission
const rsvpForm = document.getElementById('rsvp-form');
const rsvpMessage = document.getElementById('rsvp-message');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const attending = document.getElementById('attending').value;
        
        // Here you would normally send this data to a server
        // For now, we'll just show a success message
        rsvpMessage.innerHTML = `
            <div style="background: #4CAF50; color: white; padding: 1rem; border-radius: 8px;">
                Thank you ${name}! We've received your RSVP. We can't wait to celebrate with you!
            </div>
        `;
        
        // Clear form
        rsvpForm.reset();
        
        // Remove message after 5 seconds
        setTimeout(() => {
            rsvpMessage.innerHTML = '';
        }, 5000);
    });
}

// Add animation on scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.story-card, .event-card, .gallery-item');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Set initial opacity for animation
document.querySelectorAll('.story-card, .event-card, .gallery-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
});

// Trigger initial check
window.dispatchEvent(new Event('scroll'));