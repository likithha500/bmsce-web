// Component Loader
async function loadComponent(id, path) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
        const response = await fetch(path);
        const html = await response.text();
        el.innerHTML = html;
        return true;
    } catch (e) {
        console.error(`Failed to load component: ${path}`, e);
        return false;
    }
}

// Initialize App
document.addEventListener("DOMContentLoaded", async () => {
    // Load Navbar
    await loadComponent("navbar-root", "src/components/navbar/navbar.html");

    // Resume standard initialization
    initAnimations();
});

function initAnimations() {
    // Smooth scroll with Lenis
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animation
    const tl = gsap.timeline();

    tl.from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2
    })
        .from(".hero-subtitle", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6")
        .from(".hero-actions", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6")
        .from(".glass-orb", {
            scale: 0,
            opacity: 0,
            duration: 2,
            ease: "elastic.out(1, 0.3)",
            stagger: 0.2
        }, "-=1");

    // Parallax orbs
    gsap.to(".orb-1", {
        y: -100,
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    gsap.to(".orb-2", {
        y: 100,
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });
}
