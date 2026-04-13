document.addEventListener('DOMContentLoaded', () => {
    // 1. Full Screen Floating Background Skills
    const skills = [
        'Python', 'JavaScript', 'HTML5', 'CSS3', 
        'Java', 'PHP', 'C++', 'C', 'MySQL', 
        'PostgreSQL', 'Django', 'Flutter', 'Git',
        'OpenCV', 'Hadoop', 'R', 'AI', 'Deep Learning', 'Backend', 'Frontend'
    ];

    const bgContainer = document.getElementById('bg-skills');
    
    // Number of floating items depends on screen size
    const itemsCount = window.innerWidth > 768 ? 35 : 18;
    
    for (let i = 0; i < itemsCount; i++) {
        const skill = document.createElement('div');
        skill.className = 'floating-skill';
        
        // Select random skill
        skill.innerText = skills[Math.floor(Math.random() * skills.length)];
        
        // Random initial position
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        skill.style.left = `${startX}vw`;
        skill.style.top = `${startY}vh`;
        
        // Animation params
        const duration = 20 + Math.random() * 30; // 20s to 50s for slow professional drift
        const delay = Math.random() * -50; // Random offset so they don't start together
        
        skill.style.animationDuration = `${duration}s`;
        skill.style.animationDelay = `${delay}s`;
        
        // Random font size for depth effect
        skill.style.fontSize = `${0.8 + Math.random() * 1.5}rem`;

        // We want a slow drift, let's redefine the animation logic simply using CSS variables
        // Wait, the style.css uses `floatOrbit`. It uses fixed translates. 
        // Let's rely on standard floatOrbit from CSS.

        bgContainer.appendChild(skill);
    }

    // 2. Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Only observe elements with .fade-in
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
});
