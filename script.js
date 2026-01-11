// Milapo Landing Page JavaScript

// Form Submission Handlers
document.addEventListener('DOMContentLoaded', function () {
    // Hero Form Handler
    const heroForm = document.getElementById('heroForm');
    if (heroForm) {
        heroForm.addEventListener('submit', handleFormSubmit);
    }

    // Main Waitlist Form Handler
    const mainWaitlistForm = document.getElementById('mainWaitlistForm');
    if (mainWaitlistForm) {
        mainWaitlistForm.addEventListener('submit', handleFormSubmit);
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animations
    observeElements();
});

// Handle Form Submission
async function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    console.log('Form submitted:', data);

    await submitToWaitlist(data);

    showSuccessMessage(form);
}


// Submit to Waitlist (Placeholder - Replace with actual implementation)
async function submitToWaitlist(data) {
    try {
        // your deployed Google Script endpoint
        const url = "https://script.google.com/macros/s/AKfycbz7qb744cXQs7ot-3nNOZS-Y2P4Vu6edaUj3NPaJu8lXzvAwN87NNRxP6qvINtjqACWYA/exec";

        // POST to your Google Script
        const res = await fetch(url, {
            method: "POST",
            mode: "no-cors",             // use no-cors to avoid CORS errors
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        // Since no-cors, fetch will not allow checking res.ok,
        // but we can clear the UI and show success anyway.
        //showSuccessMessage();
    } catch (error) {
        console.error("Waitlist submission error:", error);
        showError("Oops — could not join waitlist. Try again later!");
    }
}


// Show Success Message
function showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div style="background: linear-gradient(135deg, #00C49A 0%, #00E5B5 100%); 
                    color: white; 
                    padding: 1.5rem; 
                    border-radius: 1rem; 
                    text-align: center; 
                    margin-top: 1rem;
                    animation: slideIn 0.3s ease-out;">
            <span class="material-symbols-outlined" style="font-size: 3rem; display: block; margin-bottom: 0.5rem;">check_circle</span>
            <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.5rem;">You're on the list!</h3>
            <p style="font-size: 1rem;">Thank you for joining the Milapo waitlist. We'll be in touch soon with exclusive early-access details.</p>
        </div>
    `;

    form.style.display = 'none';
    form.parentElement.appendChild(successDiv);
}

// Intersection Observer for Scroll Animations
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .audience-card, .feature-item, .timeline-item, .faq-item');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Add CSS for slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
