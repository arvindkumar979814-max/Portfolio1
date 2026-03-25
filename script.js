// --- 1. Mobile Menu Toggle ---
document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');

    menuIcon.onclick = () => {
        menuIcon.classList.toggle('fa-times'); // Change icon to 'X' (assuming Font Awesome is linked)
        navbar.classList.toggle('active');
    };

    // Close the menu when a link is clicked (for single-page navigation)
    document.querySelectorAll('.navbar a').forEach(link => {
        link.onclick = () => {
            if (navbar.classList.contains('active')) {
                menuIcon.classList.remove('fa-times');
                navbar.classList.remove('active');
            }
        };
    });
});

// --- 2. Dynamic Text Typing Animation ---
function textTypeEffect() {
    const textElement = document.querySelector('.text-animate');
    const fullText = textElement.getAttribute('data-text');
    const texts = fullText.split(' | ');
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 150;

    function type() {
        const currentText = texts[textIndex];
        let displayText = currentText.substring(0, charIndex);
        textElement.textContent = displayText;

        if (!isDeleting) {
            // Typing
            charIndex++;
            if (charIndex > currentText.length) {
                isDeleting = true;
                delay = 2000; // Pause at end of text
            }
        } else {
            // Deleting
            charIndex--;
            if (charIndex < 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length; // Move to next text
                delay = 500; // Pause before typing next text
            }
        }

        setTimeout(type, isDeleting ? 75 : delay); // Typing speed vs Deleting speed
    }

    type();
}

textTypeEffect();


// --- 3. Active Link Scroll Tracking (Optional, but recommended for high quality) ---
window.onscroll = () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');
    
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // Adjust offset to account for fixed header
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        
        if(top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
        }
    });
};

