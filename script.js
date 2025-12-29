// Dark mode toggle
const themeSwitch = document.getElementById('theme-switch');
themeSwitch.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeSwitch.checked = true;
}

// Modal functionality
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

const projectData = {
    1: {
        title: 'Metode Penelitian',
        description: 'Proyek ini melibatkan pembuatan sistem CRUD (Create, Read, Update, Delete) untuk penyewaan kamera. Menggunakan Laravel sebagai framework backend, Bootstrap untuk UI, dan MySQL sebagai database.',
        technologies: ['Laravel', 'Bootstrap', 'CSS', 'MySQL'],
        link: '[Link ke file PDF]',
        features: ['User authentication', 'CRUD operations', 'Responsive design', 'Database management']
    },
    2: {
        title: 'Lomba UGM Find It',
        description: 'Proyek lomba UI/UX Find It UGM. Fokus pada desain antarmuka yang intuitif dan pengalaman pengguna yang optimal.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        link: '[Link ke file PDF]',
        features: ['Modern UI design', 'Interactive elements', 'User-friendly navigation']
    },
    3: {
        title: 'TUGAS AKHIR PEMOGRAMAN WEB SERVER SIDE',
        description: 'Tugas akhir yang melibatkan pembuatan sistem CRUD untuk data makanan menggunakan PHP dan database.',
        technologies: ['Database', 'PHP', 'HTML', 'CSS'],
        link: '[Link ke file PDF]',
        features: ['Server-side processing', 'Data validation', 'Secure operations']
    },
    4: {
        title: 'Lomba SITORIS',
        description: 'Proyek lomba SITORIS UNTAR dengan fokus pada UI/UX design menggunakan Figma dan implementasi dengan HTML/CSS/PHP.',
        technologies: ['Figma', 'HTML', 'CSS', 'PHP'],
        link: '[Link ke file PDF]',
        features: ['UI/UX prototyping', 'Design implementation', 'Interactive design']
    },
    5: {
        title: 'Basic Database',
        description: 'Proyek tugas menggunakan berbagai teknologi database seperti SQL, MongoDB, dan Redis.',
        technologies: ['SQL', 'MongoDB', 'Redis'],
        link: '[Link ke file PDF]',
        features: ['Database design', 'Query optimization', 'Data management']
    },
    6: {
        title: 'Sistem Informasi Manajemen Data Siswa SMP',
        description: 'Sistem untuk menginput dan mengelola data siswa SMP menggunakan MySQL, JavaScript, dan CSS.',
        technologies: ['MySQL', 'JavaScript', 'CSS'],
        link: '[Link ke file PDF]',
        features: ['Data input forms', 'Student management', 'Report generation']
    }
};

document.querySelectorAll('.modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const projectId = e.target.getAttribute('data-project');
        const project = projectData[projectId];
        
        modalBody.innerHTML = `
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <h3>Teknologi yang Digunakan:</h3>
            <ul>
                ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
            </ul>
            <h3>Fitur Utama:</h3>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <a href="${project.link}" class="btn" target="_blank">Download PDF</a>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Timeline animation
const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.5 });

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
});

// Enhanced scroll effects
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Parallax for different sections
    const scrolled = currentScrollY * 0.5;
    document.querySelector('#hero').style.transform = `translateY(${scrolled}px)`;
    
    // Dynamic header background
    const header = document.querySelector('header');
    if (currentScrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.1)';
        header.style.backdropFilter = 'blur(20px)';
    }
    
    lastScrollY = currentScrollY;
});

// Mouse trail effect
const trail = [];
const maxTrail = 20;

document.addEventListener('mousemove', (e) => {
    trail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    if (trail.length > maxTrail) {
        trail.shift();
    }
});

function drawTrail() {
    const ctx = document.createElement('canvas').getContext('2d');
    const canvas = document.getElementById('particle-canvas');
    const mainCtx = canvas.getContext('2d');
    
    trail.forEach((point, index) => {
        const alpha = (index / trail.length) * 0.5;
        mainCtx.beginPath();
        mainCtx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        mainCtx.fillStyle = `rgba(52, 152, 219, ${alpha})`;
        mainCtx.fill();
    });
    
    requestAnimationFrame(drawTrail);
}

drawTrail();

// Random floating elements
function createFloatingElements() {
    const floatingContainer = document.createElement('div');
    floatingContainer.className = 'floating-elements';
    document.body.appendChild(floatingContainer);
    
    for (let i = 0; i < 10; i++) {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.style.left = Math.random() * 100 + '%';
        element.style.animationDelay = Math.random() * 10 + 's';
        element.style.animationDuration = (Math.random() * 10 + 10) + 's';
        floatingContainer.appendChild(element);
    }
}

createFloatingElements();

// Enhanced particle system
function createParticles() {
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.3 + 0.1,
            color: Math.random() > 0.5 ? 'rgba(255,255,255,' : 'rgba(52,152,219,',
            connections: []
        });
    }
}

function drawConnections() {
    particles.forEach((particle, i) => {
        particle.connections = [];
        particles.slice(i + 1).forEach(otherParticle => {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                particle.connections.push(otherParticle);
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(otherParticle.x, otherParticle.y);
                ctx.strokeStyle = `rgba(255,255,255,${(100 - distance) / 100 * 0.2})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        });
    });
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color + particle.opacity + ')';
        ctx.fill();
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Animate skill circles
const skillCircles = document.querySelectorAll('.skill-circle');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const percent = entry.target.dataset.percent;
            entry.target.style.setProperty('--percent', percent + 'deg');
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.5 });

skillCircles.forEach(circle => {
    skillObserver.observe(circle);
});

// 3D tilt effect for cards
document.querySelectorAll('.project-card, .tech-item, .contact-item').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
});

// Typing effect for hero text
const heroText = document.querySelector('#hero p');
const text = heroText.textContent;
heroText.textContent = '';
let i = 0;

function typeWriter() {
    if (i < text.length) {
        heroText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// Start typing effect when page loads
window.addEventListener('load', () => {
    setTimeout(typeWriter, 1000);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('#hero');
    hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
});

// Project cards hover effect enhancement
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});