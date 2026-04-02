// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    mobileMenu.classList.toggle('hidden');

    if(mobileMenu.classList.contains('hidden')) {
        menuIcon.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
    } else {
        menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
    }
}

mobileMenuBtn.addEventListener('click', toggleMenu);

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// Sticky Navbar Background and Hero Parallax
const navbar = document.getElementById('navbar');
const heroImg = document.getElementById('hero-img');

window.addEventListener('scroll', () => {
    // Navbar styling on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md', 'bg-brand-bg/95');
        navbar.classList.remove('bg-brand-bg/90', 'border-b');
    } else {
        navbar.classList.remove('shadow-md', 'bg-brand-bg/95');
        navbar.classList.add('bg-brand-bg/90', 'border-b');
    }

    if(heroImg) {
        let scrollPos = window.scrollY;

        if(scrollPos < window.innerHeight) {
            heroImg.style.transform = `scale(1.05) translateY(${scrollPos * 0.3}px)`;
        }
    }
});

// Scroll Reveal Animations
function reveal() {
    var reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100; // Trigger distance
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
// Trigger once on load
reveal();

// Set Booking Type in Form
function setBookingType(type) {
    const select = document.getElementById('booking-type');
    if(select) {
        select.value = type;
    }
}

const bookingForm = document.getElementById('booking-form');
if(bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const type = document.getElementById('booking-type').value;

        // Validation (basic)
        if(!name || !phone) {
            alert("Please fill in both name and phone number.");
            return;
        }

        
        const waNumber = "+201032920995"; 
        const message = `Hello Inspire, I want to book a workspace.\n\nName: ${name}\nPhone: ${phone}\nInterested In: ${type}\n\nPlease let me know the availability.`;
        const encodedMessage = encodeURIComponent(message);
        
        const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
        
        window.open(waUrl, '_blank');
        
        bookingForm.reset();
    });
}
