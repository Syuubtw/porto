/**
 * Portfolio 2026 — Faiz Rifki Syuhada
 * Interactive Scripts & Micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initParticleCanvas();
    initTypewriter();
    initCustomCursor();
    initTiltCards();
    initProjectFilters();
    initProjectModals();
    initCertModals();
    initScrollObservers();
    initMobileNav();
    initMetricsCounter();
});

/* ==========================================================================
   1. Theme Management (Dark / Light)
   ========================================================================== */
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const html = document.documentElement;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('porto_theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else {
        html.setAttribute('data-theme', 'dark'); // Default dark
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('porto_theme', newTheme);
            showToast(`Mode tema diubah ke: ${newTheme === 'dark' ? 'Gelap (Dark)' : 'Terang (Light)'}`);
        });
    }
}

/* ==========================================================================
   2. Interactive Cosmic Particle Canvas
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let mouse = { x: -1000, y: -1000, radius: 140 };
    let particles = [];

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createParticles();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.6;
            this.baseX = this.x;
            this.baseY = this.y;
            this.density = (Math.random() * 20) + 5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.color = Math.random() > 0.4 ? 'rgba(99, 102, 241, ' : 'rgba(6, 182, 212, ';
            this.alpha = Math.random() * 0.6 + 0.2;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.alpha + ')';
            ctx.fill();
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off edges
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;

            // Mouse interaction
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (mouse.radius - distance) / mouse.radius;
                const directionX = forceDirectionX * force * this.density * 0.35;
                const directionY = forceDirectionY * force * this.density * 0.35;

                this.x -= directionX;
                this.y -= directionY;
            }
        }
    }

    function createParticles() {
        particles = [];
        const count = Math.min(Math.floor((width * height) / 9000), 120);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectLines() {
        const maxDist = 110;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.22;
                    ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].draw();
            particles[i].update();
        }
        connectLines();
        requestAnimationFrame(animate);
    }

    createParticles();
    animate();
}

/* ==========================================================================
   3. Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;

    const phrases = [
        'Front-End Web Developer',
        'Galactic Problem Solver · NASA 2026',
        'UI/UX Creative Designer',
        'Sistem Informasi — UTDI'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function tick() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            el.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            el.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1600; // Pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 350; // Pause before new phrase
        }

        setTimeout(tick, typingSpeed);
    }

    tick();
}

/* ==========================================================================
   4. Custom Cursor & Follower (Desktop Only)
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    if (!cursor || !follower || window.matchMedia('(pointer: coarse)').matches) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    function follow() {
        posX += (mouseX - posX) * 0.16;
        posY += (mouseY - posY) * 0.16;
        follower.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
        requestAnimationFrame(follow);
    }
    follow();

    // Hover scales
    const interactiveElements = document.querySelectorAll('a, button, .tilt-card, .filter-tab');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(2.2)`;
            follower.style.transform = `translate3d(${posX}px, ${posY}px, 0) scale(1.4)`;
            follower.style.borderColor = 'rgba(6, 182, 212, 0.7)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1)`;
            follower.style.transform = `translate3d(${posX}px, ${posY}px, 0) scale(1)`;
            follower.style.borderColor = 'rgba(99, 102, 241, 0.4)';
        });
    });
}

/* ==========================================================================
   5. Smooth 3D Card Tilt Effect
   ========================================================================== */
function initTiltCards() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6; // max 6 deg
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

/* ==========================================================================
   6. Project Filter Tabs
   ========================================================================== */
function initProjectFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.project-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });
}

/* ==========================================================================
   7. Project Detail Modals
   ========================================================================== */
const projectDetails = {
    'warung-ai': {
        badge: '#BuildHybridAI 2026 · Team TDR-3000',
        role: 'PIC Sistem Kasir (Struk + Restock) & Keamanan Data — Syuhada',
        title: 'Warung AI — Kasir, Stok & Keuangan Offline-First',
        desc: 'Aplikasi PWA kasir dan manajemen stok warung offline-first dengan AI on-device (Gemini Nano) & Cloud Gemini yang dibangun untuk kompetisi #BuildHybridAI 2026. Berfungsi penuh tanpa koneksi internet menggunakan IndexedDB dan melakukan sinkronisasi ke Firestore saat online.',
        features: [
            'Modal Struk (3.1): nomor nota otomatis, rincian barang, total, kembalian, dan tombol "Transaksi Baru" yang mengosongkan keranjang.',
            'Cetak Struk Thermal (3.2): dukungan cetak langsung via window.print() + @media print khusus printer thermal 58mm / 80mm.',
            'Bagikan Struk WhatsApp (3.3): tombol salin teks nota terformat rapi untuk dikirim via WhatsApp.',
            'Restock Cepat (3.4): tombol + Stok per produk, ambang menipis per produk, dan fungsi updateProductStock(id, addedQty) di js/db.js yang tercatat ke syncQueue.',
            'Saran Pembulatan Kembalian (3.5): rekomendasi cerdas (contoh: total Rp 23.500, bayar Rp 50.000 → saran "minta Rp 3.500 agar kembalian genap Rp 30.000").',
            'Keamanan Stored-XSS (2.1): seluruh render (produk, keranjang, hasil pencarian) menggunakan textContent / escape HTML.',
            'Perbaikan Bug Tanggal UTC (2.2): pencatatan date dan getTodaySummary() menggunakan tanggal lokal WIB.',
            'Checkout Aman (2.3): disable tombol selama recordSale() async, cek ulang stok di dalam transaksi tulis, serta validasi input + try/catch form.'
        ],
        technologies: ['Offline-First PWA', 'IndexedDB (js/db.js)', 'JavaScript ES6+', 'Gemini Nano AI', 'Firebase Firestore', 'Print CSS 58/80mm'],
        liveUrl: 'https://warung-ai-rho.vercel.app',
        repoUrl: 'https://github.com/saaandbite/warung-ai'
    },
    'nasa-spaceapp': {
        badge: 'NASA Space Apps Challenge 2026 · Winner',
        role: 'UI Web Designer & Front-End Interface',
        title: 'Is It a Meteor Shower? — SpaceApp',
        desc: 'Proyek pemenang penghargaan Galactic Problem Solver di NASA Space Apps Challenge 2026. Aplikasi web dokumenter interaktif berbasis data astronomi dan simulator dampak meteorit menggunakan dataset resmi NASA.',
        features: [
            'Merancang tampilan UI Web bergaya dokumenter parallax (Page 1) yang imersif dan responsif.',
            'Integrasi visualisasi Treasure Map 3D globe & simulator dampak meteorit.',
            'Pengolahan dan penyajian data historis meteorit serta orbit objek dekat bumi (NASA NeoWs).',
            'Di-deploy otomatis melalui Vercel dengan performa ringan dan cepat.'
        ],
        technologies: ['UI Web Design', 'HTML5 / CSS3', 'JavaScript ES6+', 'NASA NeoWs Data', 'Vercel'],
        liveUrl: 'https://spaceapp-page1.vercel.app',
        repoUrl: 'https://github.com/saaandbite/spaceapp',
        pdf: 'NASA-Space-Apps-2026.pdf',
        pdfLabel: 'Unduh Sertifikat NASA'
    },
    'pangan-watcher': {
        badge: 'Project Sendiri · Live on Vercel (Manual Backend)',
        role: 'Solo Developer (Backend FastAPI & Frontend)',
        title: 'Pangan Watcher — Dashboard Pemantauan Kerawanan Pangan',
        desc: 'Sistem peringatan dini spasial berbasis algoritma K-Means Clustering dengan analisis multivariat komoditas pangan, dilengkapi Peta WebGIS, Alert Center, Analitik Tren, dan Python FastAPI + PostgreSQL.',
        note: 'Catatan Teknis: Antarmuka web sudah live di Vercel (pangan-watcher-5c1y.vercel.app), namun untuk menjalankan sistem secara penuh (membaca database & analisis klaster), server backend Python FastAPI (uvicorn) harus dinyalakan secara manual di lingkungan lokal.',
        features: [
            'Algoritma K-Means Clustering untuk pemetaan Zona Aman, Zona Waspada, dan Zona Kritis.',
            'Peta WebGIS interaktif, Alert Center peringatan lonjakan harga (>15%), serta Analitik Tren.',
            'Backend REST API menggunakan Python FastAPI dengan 7 tabel relasional PostgreSQL.',
            'Layanan ingestion & upload data Excel otomatis menggunakan Pandas (ingestion_service.py).'
        ],
        technologies: ['Python FastAPI', 'K-Means Clustering', 'Peta WebGIS', 'PostgreSQL', 'Pandas', 'Vercel'],
        liveUrl: 'https://pangan-watcher-5c1y.vercel.app',
        repoUrl: 'https://github.com/Syuubtw/pangan-watcher'
    },
    'fourji-graduation': {
        badge: 'Client Web Application · Laravel Blade',
        role: 'Fullstack Web Developer',
        title: 'Fourji Graduation — Client Photo Proofing Web App',
        desc: 'Aplikasi web khusus untuk layanan fotografi wisuda yang memudahkan klien memilih foto hasil sesi pemotretan secara online dengan integrasi Google Drive serta ekspor ke Adobe Lightroom.',
        features: [
            'Sistem Client Photo Proofing interaktif untuk seleksi dan penandaan foto favorit klien.',
            'Integrasi langsung dengan penyimpanan cloud Google Drive.',
            'Fitur ekspor daftar nama file terpilih yang kompatibel dengan alur kerja Adobe Lightroom.',
            'Dibangun menggunakan Laravel Blade untuk rendering server-side yang rapi.'
        ],
        technologies: ['Laravel Blade', 'PHP', 'Google Drive Integration', 'Lightroom Export', 'CSS3'],
        repoUrl: 'https://github.com/Syuubtw/fourjigraduation'
    },
    'coffeeshop-esb': {
        badge: 'POS & Operational System · Live on Vercel',
        role: 'Web Developer',
        title: 'Coffeeshop ESB System',
        desc: 'Sistem informasi dan manajemen operasional kedai kopi (Enterprise Service Bus / POS) berbasis PHP untuk menangani pencatatan pesanan, menu, dan alur transaksi harian.',
        features: [
            'Manajemen daftar menu minuman/makanan kedai kopi dan kategori produk.',
            'Pemrosesan pesanan pelanggan dan pencatatan transaksi kasir terintegrasi.',
            'Basis data relasional untuk riwayat penjualan dan pengelolaan stok.'
        ],
        technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
        liveUrl: 'https://coffeeshop-esb-system.vercel.app',
        repoUrl: 'https://github.com/Syuubtw/coffeeshop-esb-system'
    },
    'toko-komputer': {
        badge: 'E-Commerce & Inventory · Live on Vercel',
        role: 'Web Developer',
        title: 'Sistem Penjualan Toko Komputer',
        desc: 'Aplikasi web katalog dan manajemen penjualan perangkat keras komputer (PC, komponen, dan aksesoris) yang dibangun menggunakan PHP dan MySQL.',
        features: [
            'Katalog produk perangkat keras dengan detail spesifikasi dan harga.',
            'Operasi CRUD lengkap untuk manajemen stok barang toko komputer.',
            'Proses transaksi penjualan dan pencatatan data pelanggan.'
        ],
        technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap'],
        liveUrl: 'https://toko-komputer-ohnz.vercel.app/',
        repoUrl: 'https://github.com/Syuubtw/toko-komputer'
    },
    'kamera-rent': {
        badge: 'Fullstack Web Application · Live on Vercel',
        title: 'Sistem Penyewaan Kamera (Sewa-Kamera)',
        desc: 'Aplikasi manajemen rental kamera berbasis PHP & Laravel. Memfasilitasi proses peminjaman, tracking stok unit kamera dan lensa, manajemen pelanggan, penghitungan denda keterlambatan, hingga rekap laporan transaksi.',
        features: [
            'Sistem autentikasi multi-user (Admin & Pelanggan)',
            'Operasi CRUD lengkap untuk data inventaris kamera',
            'Kalkulasi otomatis biaya rental dan durasi sewa',
            'Laporan transaksi terstruktur dan siap cetak'
        ],
        technologies: ['PHP / Laravel', 'Bootstrap 5', 'MySQL Database', 'CSS3'],
        liveUrl: 'https://sewa-kamera-ruddy.vercel.app',
        repoUrl: 'https://github.com/Syuubtw/sewa-kamera',
        pdf: 'Metode Penelitian.pdf',
        pdfLabel: 'Unduh Laporan Proyek (PDF)'
    },
    'business-cloud': {
        badge: 'Cloud Architecture & IT Alignment',
        role: 'System & Cloud Designer',
        title: 'Business Cloud Design',
        desc: 'Kumpulan kajian, perancangan arsitektur cloud bisnis, penyelarasan strategi TI dengan tujuan bisnis (IT Alignment), serta pemodelan layanan komputasi awan.',
        features: [
            'Analisis paradigma cloud computing & pemanfaatan teknologi open-source.',
            'Perancangan arsitektur private cloud dan IT-Business Alignment.',
            'Evaluasi model layanan cloud (IaaS, PaaS, SaaS) untuk kebutuhan bisnis.'
        ],
        technologies: ['Cloud Architecture', 'Private Cloud', 'IT Alignment', 'System Design'],
        repoUrl: 'https://github.com/Syuubtw/business-cloud-design'
    },
    'find-it': {
        badge: 'Kompetisi Nasional UI/UX',
        title: 'Desain Aplikasi Mobile (Lomba UGM Find It)',
        desc: 'Rancangan desain antarmuka pengguna (UI) dan alur pengalaman pengguna (UX) untuk kompetisi nasional Find It Universitas Gadjah Mada. Berfokus pada kemudahan akses, kesederhanaan alur checkout, serta riset kebutuhan pengguna modern.',
        features: [
            'User journey map & Wireframing menyeluruh',
            'Design system konsisten dengan komponen atomik',
            'Prototipe interaktif dengan transisi mulus',
            'Penerapan prinsip heuristik usability'
        ],
        technologies: ['Figma UI/UX', 'Interactive Prototyping', 'User Research', 'HTML / CSS'],
        pdf: 'UX Find It.pdf',
        pdfLabel: 'Unduh Proposal Desain (PDF)'
    },
    'sitoris-untar': {
        badge: 'Kompetisi Inovasi Teknologi',
        title: 'Lomba SITORIS — Universitas Tarumanagara',
        desc: 'Karya inovasi teknologi informasi pada kompetisi SITORIS UNTAR. Menggabungkan arsitektur web modern dengan antarmuka yang bersih untuk mempermudah akses informasi terdistribusi.',
        features: [
            'Desain prototipe visual dengan Figma',
            'Implementasi mock antarmuka responsif',
            'Alur interaksi pengguna yang intuitif',
            'Dokumentasi teknis spesifikasi sistem'
        ],
        technologies: ['Figma', 'HTML5', 'CSS3', 'PHP Prototype'],
        pdf: 'Lomba Untar.pdf',
        pdfLabel: 'Unduh Dokumen Lomba (PDF)'
    },
    'crud-makanan': {
        badge: 'Backend Web Development',
        title: 'Aplikasi CRUD Makanan Server-Side',
        desc: 'Sistem pengelolaan katalog kuliner dan transaksi pemesanan makanan dengan implementasi pemrosesan server-side yang aman menggunakan PHP native dan MySQL.',
        features: [
            'Validasi input data formulir yang aman di sisi server',
            'Manajemen upload gambar menu dan harga',
            'Query database efisien untuk filtering data makanan',
            'Tampilan responsif dengan Bootstrap'
        ],
        technologies: ['PHP Native', 'MySQL', 'SQL Query', 'HTML5 & CSS3'],
        pdf: 'TUGAS AKHIR PEMOGRAMAN WEB SERVER SIDE.pdf',
        pdfLabel: 'Unduh Laporan Tugas Akhir (PDF)'
    },
    'database-exp': {
        badge: 'Arsitektur Basis Data',
        title: 'Eksplorasi Basis Data Relasional & NoSQL',
        desc: 'Proyek komprehensif menguji dan mengimplementasikan multi-model database. Membandingkan performa skema relasional di SQL/MySQL, pemodelan dokumen di MongoDB, dan caching in-memory berkecepatan tinggi dengan Redis.',
        features: [
            'Normalisasi dan perancangan Entity Relationship Diagram (ERD)',
            'Operasi query agregasi pada dokumen MongoDB',
            'Penerapan Key-Value caching Redis untuk percepatan data read',
            'Benchmark performa query antar tipe database'
        ],
        technologies: ['Relational SQL', 'MongoDB (NoSQL)', 'Redis Cache', 'Database Indexing'],
        pdf: 'Basic Database.pdf',
        pdfLabel: 'Unduh Makalah Database (PDF)'
    },
    'sim-siswa': {
        badge: 'Sistem Informasi Manajemen',
        title: 'Sistem Informasi Manajemen Data Siswa SMP',
        desc: 'Aplikasi pengelolaan biodata, rekam akademik, dan data kelas siswa SMP berbasis web untuk mengefisiensikan tugas staf tata usaha dan pengajar.',
        features: [
            'Formulir input data siswa dengan validasi JavaScript',
            'Pencarian dan filter data siswa secara instan',
            'Relasi tabel data siswa, kelas, dan orang tua di MySQL',
            'Dashboard ringkasan statistik jumlah siswa'
        ],
        technologies: ['MySQL Database', 'JavaScript', 'CSS3', 'HTML5 Form'],
        pdf: 'Sistem Informasi Manejemen.pdf',
        pdfLabel: 'Unduh Laporan SIM (PDF)'
    }
};

function initProjectModals() {
    const modal = document.getElementById('project-modal');
    const content = document.getElementById('project-modal-content');
    const buttons = document.querySelectorAll('.open-project-modal-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-project');
            const data = projectDetails[key];
            if (!data) return;

            const roleHtml = data.role
                ? `<div class="project-modal-role"><i class="fas fa-user-tag"></i> Peran: <strong>${data.role}</strong></div>`
                : '';

            const noteHtml = data.note
                ? `<div class="project-modal-note"><i class="fas fa-exclamation-triangle"></i> <span>${data.note}</span></div>`
                : '';

            const footerLinks = [];
            if (data.liveUrl) {
                footerLinks.push(`<a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Buka Live Demo</a>`);
            }
            if (data.repoUrl) {
                footerLinks.push(`<a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn ${data.liveUrl ? 'btn-secondary' : 'btn-primary'}"><i class="fab fa-github"></i> Lihat Repository</a>`);
            }
            if (data.pdf) {
                footerLinks.push(`<a href="${data.pdf}" download class="btn btn-secondary"><i class="fas fa-file-pdf"></i> ${data.pdfLabel || 'Unduh PDF'}</a>`);
            }
            footerLinks.push(`<button class="btn btn-glass" onclick="closeProjectModal()">Tutup Pratinjau</button>`);

            content.innerHTML = `
                <div class="project-modal-header">
                    <span class="badge">${data.badge}</span>
                    <h2>${data.title}</h2>
                    ${roleHtml}
                    <p class="text-muted">${data.desc}</p>
                </div>

                ${noteHtml}

                <div class="project-modal-section">
                    <h4>Fitur &amp; Kontribusi Utama:</h4>
                    <ul class="project-modal-features">
                        ${data.features.map(f => `<li><i class="fas fa-check-circle"></i> <span>${f}</span></li>`).join('')}
                    </ul>
                </div>

                <div class="project-modal-section">
                    <h4>Teknologi yang Digunakan:</h4>
                    <div class="project-modal-techs">
                        ${data.technologies.map(t => `<span>${t}</span>`).join('')}
                    </div>
                </div>

                <div class="project-modal-footer">
                    ${footerLinks.join('')}
                </div>
            `;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeProjectModal();
        });
    }
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* ==========================================================================
   8. Certificate Lightbox Modals
   ========================================================================== */
const certData = {
    'gajihub': {
        img: 'internship-gajihub-2026.png',
        title: 'Certificate of Completion — Backend Developer Intern · PT. Gajihub Berhati Nyaman',
        desc: 'Diberikan kepada Faiz Rifki Syuhada atas keberhasilan menyelesaikan program magang di PT. Gajihub Berhati Nyaman (GajiHub) selama periode 02 Maret 2026 — 04 Juli 2026. Faiz menunjukkan profesionalisme, dedikasi, adaptabilitas, dan komitmen kuat dalam menjalankan tanggung jawab serta berkontribusi pada lingkungan kerja. Ditandatangani oleh Pria Bagus Adi Wijaya — Business Development, Yogyakarta, 04 Juli 2026.',
        pdf: 'internship-gajihub-2026.pdf'
    },
    'nasa': {
        img: 'nasa-space-apps-2026.png',
        title: 'NASA Space Apps Challenge 2026 — Galactic Problem Solver',
        desc: 'Dianugerahkan kepada Faiz Rifki Syuhada atas kontribusi luar biasa dalam memecahkan tantangan sains antariksa dunia: "Be An Earth System Trend Detective!" (14–15 November 2026). Ditandatangani oleh Dr. Marc Kuchner, Program Scientist NASA Space Apps.',
        pdf: 'NASA-Space-Apps-2026.pdf'
    },
    'findit': {
        img: 'findit-2025.jpg',
        title: 'Sertifikat Lomba UX FIND IT! 2025 — UGM',
        desc: 'Sertifikat keikutsertaan kompetisi UI/UX Design pada ajang bergengsi FIND IT! 2025 yang diselenggarakan oleh Universitas Gadjah Mada (UGM) Yogyakarta.',
        pdf: 'UX Find It.pdf'
    },
    'untar': {
        img: 'sertifikatuntar.jpg',
        title: 'Sertifikat Kompetisi Teknologi SITORIS — UNTAR',
        desc: 'Sertifikat resmi keikutsertaan kompetisi inovasi perangkat lunak dan desain teknologi informasi SITORIS 2025 di Universitas Tarumanagara (UNTAR) Jakarta.',
        pdf: 'Lomba Untar.pdf'
    }
};

function initCertModals() {
    const openButtons = document.querySelectorAll('.open-cert-modal-btn');
    openButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const certKey = btn.getAttribute('data-cert');
            openCertModal(certKey);
        });
    });

    const modal = document.getElementById('cert-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeCertModal();
        });
    }
}

function openCertModal(key) {
    const data = certData[key];
    if (!data) return;

    const modal = document.getElementById('cert-modal');
    const imgEl = document.getElementById('cert-modal-img');
    const titleEl = document.getElementById('cert-modal-title');
    const descEl = document.getElementById('cert-modal-desc');
    const dlImg = document.getElementById('cert-modal-download-img');
    const dlPdf = document.getElementById('cert-modal-download-pdf');

    imgEl.src = data.img;
    imgEl.alt = data.title;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;

    dlImg.href = data.img;
    dlPdf.href = data.pdf;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCertModal() {
    const modal = document.getElementById('cert-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Global escape key handler
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCertModal();
        closeProjectModal();
    }
});

/* ==========================================================================
   9. Scroll Observers (Header, Active Nav, Meter Fill)
   ========================================================================== */
function initScrollObservers() {
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const meterFills = document.querySelectorAll('.meter-fill');

    // Header blur on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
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

    // Skill meter animation observer
    const meterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.2 });

    meterFills.forEach(fill => meterObserver.observe(fill));
}

/* ==========================================================================
   10. Metrics Counter Animation
   ========================================================================== */
function initMetricsCounter() {
    const counters = document.querySelectorAll('.metric-number');
    let hasAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    if (isNaN(target)) return;

                    let count = 0;
                    const duration = 1200;
                    const increment = target / (duration / 20);

                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            counter.textContent = target === 2026 ? '2026' : `${target}+`;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(count);
                        }
                    }, 20);
                });
            }
        });
    }, { threshold: 0.4 });

    const heroSection = document.getElementById('hero');
    if (heroSection) counterObserver.observe(heroSection);
}

/* ==========================================================================
   11. Mobile Navigation Menu
   ========================================================================== */
function initMobileNav() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav-link');

    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('active');
        btn.setAttribute('aria-expanded', isOpen);
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            btn.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ==========================================================================
   12. Utilities: Copy to Clipboard, Quick Form, Toast
   ========================================================================== */
function copyToClipboard(text, message) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(message || 'Teks berhasil disalin!');
        }).catch(() => {
            fallbackCopy(text, message);
        });
    } else {
        fallbackCopy(text, message);
    }
}

function fallbackCopy(text, message) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(message || 'Teks berhasil disalin!');
    } catch (err) {
        showToast('Gagal menyalin teks.');
    }
    document.body.removeChild(textArea);
}

function showToast(text) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${text}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function handleFormSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('form-name').value;
    const subject = document.getElementById('form-subject').value;
    const message = document.getElementById('form-message').value;

    const mailtoUrl = `mailto:andirifki2107@gmail.com?subject=${encodeURIComponent(`[Portofolio] ${subject} - dari ${name}`)}&body=${encodeURIComponent(message)}`;
    
    showToast('Membuka aplikasi email...');
    setTimeout(() => {
        window.location.href = mailtoUrl;
    }, 400);
}
