function sendMail() {
    // Get form values using IDs
    let parms = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };
    
    // Send email using EmailJS
    emailjs.send("service_1i0kt1a", "template_457c4cg", parms)
        .then(function(response) {
            alert("Message Sent Successfully!");
            //Clear message after message sent
            document.getElementById("contactForm").reset();
        })
        .catch(function(error) {
            alert("Failed to send message. Error: " + error.text);
            console.error("EmailJS Error:", error);
        });
}



// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('.nav-links a'); // Get all nav links
navLinks.forEach(link => {
    // Add click event to each nav link
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href'); // Get target section
        if (targetId.startsWith('#')) {
            e.preventDefault(); // Prevent default jump
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth' // Smooth scroll
            });
        }
    });
});

// Animate hero section on page load
window.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero'); // Get hero section
    if (hero) {
        hero.style.opacity = 0; // Start hidden
        setTimeout(() => {
            hero.style.transition = 'opacity 1s'; // Fade in
            hero.style.opacity = 1;
        }, 200);
    }
});

// Show feedback when contact form is submitted
const contactForm = document.querySelector('.contact-form'); // Get contact form
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page reload
        alert('Thank you for reaching out! I will get back to you soon.'); // Show alert
        contactForm.reset(); // Reset form fields
    });
}

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card'); // Get all project cards
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.classList.add('active'); // Add active class on hover
    });
    card.addEventListener('mouseleave', () => {
        card.classList.remove('active'); // Remove active class
    });
});

