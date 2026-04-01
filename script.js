document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. SMOOTH SLIDER LOGIC ---
    let currentSlide = 0;
    const track = document.getElementById('sliderTrack');
    const slides = document.querySelectorAll('.slide');

    if (track && slides.length > 0) {
        const moveSlider = () => {
            currentSlide++;
            if (currentSlide >= slides.length) currentSlide = 0;
            const percentage = currentSlide * (100 / slides.length);
            track.style.transform = `translateX(-${percentage}%)`;
        };
        setInterval(moveSlider, 5000);
    }

    // --- 2. SCROLL REVEAL (FADE UP) ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .slot, .photo-slot, table, .section-divider').forEach(el => {
        el.classList.add('reveal'); // Ensure class exists
        revealObserver.observe(el);
    });

    // --- 3. MOUSE-REACTIVE SNOW ---
    const canvas = document.getElementById('snow-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w, h, particles = [];
        let mouse = { x: -1000, y: -1000 };

        window.addEventListener('mousemove', e => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        const initSnow = () => {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w;
            canvas.height = h;
            particles = Array.from({ length: 140 }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 4 + 1,
                sp: Math.random() * 0.7 + 0.3, // Soft speed
                vx: 0, 
                vy: 0
            }));
        };

        const drawSnow = () => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
            ctx.beginPath();
            particles.forEach(p => {
                let dx = p.x - mouse.x;
                let dy = p.y - mouse.y;
                let d = Math.sqrt(dx*dx + dy*dy);
                
                if (d < 150) { // Repulsion distance
                    let f = (150 - d) / 150;
                    p.vx += (dx / d) * f * 5;
                    p.vy += (dy / d) * f * 5;
                }

                p.x += p.vx + Math.sin(p.y / 80) * 0.5;
                p.y += p.vy + p.sp;
                p.vx *= 0.94; // Friction
                p.vy *= 0.94;

                if (p.y > h) { p.y = -10; p.x = Math.random() * w; }
                if (p.x > w) p.x = 0; if (p.x < 0) p.x = w;

                ctx.moveTo(p.x, p.y);
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            });
            ctx.fill();
            requestAnimationFrame(drawSnow);
        };

        window.addEventListener('resize', initSnow);
        initSnow();
        drawSnow();
    }
});