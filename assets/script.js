// Smooth scroll between sections
const links = document.querySelectorAll('a[href^="#"]');
for (const link of links) {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Scroll-to-top button
const scrollBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollBtn.style.display = 'inline-block';
    } else {
        scrollBtn.style.display = 'none';
    }
});
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Dark/light mode toggle
const toggleMode = document.getElementById('toggle-mode');
toggleMode.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleMode.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Download CV as PDF (optional)
document.getElementById('download-cv').addEventListener('click', function(e) {
    e.preventDefault();
    // Replace with actual PDF file if available
    window.open('assets/ShahzaibShaikh_CV.pdf', '_blank');
});
