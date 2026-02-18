const bgVideo = document.getElementById('bgVideo');
const soundToggle = document.getElementById('soundToggle');

function setSoundButtonLabel() {
    if (!soundToggle) return;
    const isOn = bgVideo ? !bgVideo.muted : false;
    soundToggle.textContent = isOn ? 'Sound: On' : 'Sound: Off';
}

function ensureVideoPlayingMuted() {
    if (!bgVideo) return;
    bgVideo.muted = true; // allow autoplay
    bgVideo.volume = 0.35;
    bgVideo.play().catch(() => {
        // ignore: autoplay policies vary
    });
    setSoundButtonLabel();
}

function toggleVideoSound() {
    if (!bgVideo || !soundToggle) return;

    const turnOn = bgVideo.muted;
    if (turnOn) {
        bgVideo.muted = false;
        bgVideo.volume = 0.35;
        bgVideo.play()
            .then(() => {
                setSoundButtonLabel();
            })
            .catch(() => {
                // Browser blocked sound; revert to muted.
                bgVideo.muted = true;
                setSoundButtonLabel();
            });
        return;
    }

    bgVideo.muted = true;
    setSoundButtonLabel();
}

if (soundToggle) {
    soundToggle.addEventListener('click', toggleVideoSound);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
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

window.addEventListener('load', () => {
    ensureVideoPlayingMuted();
    if (bgVideo) {
        bgVideo.addEventListener('ended', () => {
            bgVideo.currentTime = 0;
            bgVideo.play().catch(() => {});
        });
    }
});

// Try to enable video sound on the first user gesture (autoplay-with-sound is blocked).
document.addEventListener(
    'pointerdown',
    () => {
        if (!bgVideo || !bgVideo.muted) return;
        bgVideo.muted = false;
        bgVideo.volume = 0.35;
        bgVideo.play()
            .then(() => setSoundButtonLabel())
            .catch(() => {
                bgVideo.muted = true;
                setSoundButtonLabel();
            });
    },
    { once: true }
);

// Fade in animation on scroll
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

// Observe all sections
document.querySelectorAll('.section-content, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
