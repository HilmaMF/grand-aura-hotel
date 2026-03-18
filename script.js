// --- SCROLL SPY LOGIC (Auto-highlight Navigation Links) ---
const sections = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Check if the scroll position is currently inside the section
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// --- Form Submission Simulation ---
function submitForm(event) {
    event.preventDefault(); 
    const btn = event.target.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = "Sending...";
    
    setTimeout(() => {
        alert("Thank you for choosing The Grand Aura! Our event managers will contact you within 24 hours.");
        event.target.reset(); 
        btn.innerText = originalText; 
    }, 1500);
}

// --- IMAGE GALLERY DATA FOR FACILITIES ---
const galleryData = {
    suites: [
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop"  
    ],
    ballroom: [
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"  
    ],
    dining: [
        "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop"  
    ],
    bar: [
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1974&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=1986&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=2070&auto=format&fit=crop"  
    ],
    gym: [
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop"  
    ],
    spa: [
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2070&auto=format&fit=crop"  
    ],
    parking: [
        "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1758448721161-7b3df5ec04b3?w=600&auto=format&fit=crop&q=60", 
        "https://images.unsplash.com/photo-1627285886624-5cd637dafb50?w=600&auto=format&fit=crop&q=60"  
    ],
    kids: [
        "https://images.unsplash.com/photo-1566579090262-51cde5ebe92e?q=80&w=2070&auto=format&fit=crop", // Playroom
        "https://images.unsplash.com/photo-1501686637-b7aa9c48a882?q=80&w=2070&auto=format&fit=crop", // Toys
        "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2040&auto=format&fit=crop"  // Kids activity area
    ]
};

// --- MODAL LOGIC ---
function openGallery(category, title) {
    const modal = document.getElementById('galleryModal');
    const titleElement = document.getElementById('galleryTitle');
    const gridElement = document.getElementById('galleryGrid');

    titleElement.innerText = title;
    gridElement.innerHTML = '';

    if(galleryData[category]) {
        galleryData[category].forEach(imageUrl => {
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = category + " image";
            gridElement.appendChild(img);
        });
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

function closeGallery() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; 
}

document.getElementById('galleryModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeGallery();
    }
});
// --- FAQ ACCORDION LOGIC ---
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other open FAQs
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            }
        });

        // Toggle the clicked FAQ
        item.classList.toggle('active');
        const answer = item.querySelector('.faq-answer');
        
        if (item.classList.contains('active')) {
            // Set max-height to the actual scroll height so it animates smoothly
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});
// --- ONLINE BOOKING SUBMISSION SIMULATION ---
function submitBooking(event) {
    event.preventDefault(); 
    const btn = event.target.querySelector('button');
    const originalText = btn.innerText;
    
    // Change button text to show it is loading
    btn.innerText = "Checking Availability...";
    btn.style.opacity = "0.7";
    
    // Simulate a network request delay (2 seconds)
    setTimeout(() => {
        alert("🎉 Excellent! We have availability for your selected dates. Redirecting to our secure payment portal...");
        event.target.reset(); // Clear the form
        btn.innerText = originalText; // Reset button text
        btn.style.opacity = "1";
    }, 2000);
}
// --- MOBILE HAMBURGER MENU LOGIC ---
const menuToggle = document.querySelector('#mobile-menu');
const navLinksContainer = document.querySelector('.nav-links');

// Toggle menu open/close when tapping the hamburger icon
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active'); // Turns hamburger into X
    navLinksContainer.classList.toggle('active'); // Slides menu in
});

// Close the mobile menu automatically when a link is clicked
const mobileLinks = document.querySelectorAll('.nav-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
    });
});
// --- HERO SHAPE IMAGE SLIDESHOW ---
const heroImages = document.querySelectorAll('.hero-image-wrapper img');
let currentHeroImage = 0;

if(heroImages.length > 0) {
    setInterval(() => {
        // Remove active class from the current image
        heroImages[currentHeroImage].classList.remove('active');
        
        // Calculate the next image (loops back to 0 when it reaches the end)
        currentHeroImage = (currentHeroImage + 1) % heroImages.length;
        
        // Add active class to the new image so it fades in
        heroImages[currentHeroImage].classList.add('active');
        
    }, 4000); // Changes image every 4000 milliseconds (4 seconds)
}
// --- FULL-SCREEN BACKGROUND SLIDESHOW LOGIC ---
const slides = document.querySelectorAll('.hero-slider .slide');
let currentSlide = 0;

if(slides.length > 0) {
    setInterval(() => {
        // Hide current slide
        slides[currentSlide].classList.remove('active');
        
        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Show new slide
        slides[currentSlide].classList.add('active');
        
    }, 4000); // Changes image every 4 seconds
}
// --- SMART AUTO-HIDING NAVBAR LOGIC ---
const nav = document.querySelector('nav');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // 1. Transparent at top, solid background when scrolled down
    if (currentScrollY > 50) {
        nav.style.background = "rgba(13, 19, 33, 0.95)"; // Dark background
        nav.style.borderBottom = "1px solid rgba(212, 175, 55, 0.2)"; // Gold border
    } else {
        nav.style.background = "transparent";
        nav.style.borderBottom = "1px solid transparent";
    }

    // 2. Hide when scrolling down, Show when scrolling up
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // User is scrolling DOWN, and is past the top 100px of the site
        nav.classList.add('nav-hidden');
    } else {
        // User is scrolling UP
        nav.classList.remove('nav-hidden');
    }

    // Update the last scroll position to the current one
    lastScrollY = currentScrollY;
});
// --- HIGH-TECH SCROLL REVEAL ANIMATIONS ---
// This detects when elements enter the screen
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.15, // Triggers when 15% of the element is visible
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            
            // If the revealed element contains our counters, start the counting animation!
            if (entry.target.classList.contains('about-stats')) {
                startCounters();
            }
            
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// --- ANIMATED NUMBER COUNTER LOGIC ---
let countersStarted = false;

function startCounters() {
    if (countersStarted) return; // Prevents running twice
    countersStarted = true;
    
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            // Calculate the increment step
            const inc = target / speed;

            // If count is below target, add increment and run again
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target; // Ensure it ends exactly on the target number
            }
        };

        updateCount();
    });
}