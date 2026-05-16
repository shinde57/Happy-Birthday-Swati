

document.addEventListener('DOMContentLoaded', () => {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const gallerySection = document.getElementById('gallerySection');
    const gallery = document.getElementById('gallery');

    // The media from the directory
    const media = [
        "WhatsApp Image 2026-05-16 at 2.11.28 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.44 PM (1).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.44 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.45 PM (1).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.45 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.46 PM (1).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.46 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.47 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.48 PM (1).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.48 PM (2).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.48 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.49 PM (1).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.49 PM.jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.50 PM (1).jpeg",
        "WhatsApp Image 2026-05-16 at 2.16.50 PM.jpeg",
        "WhatsApp Video 2026-05-16 at 2.16.44 PM.mp4"
    ];

    function fireConfetti() {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Confetti from two sides
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }

    surpriseBtn.addEventListener('click', () => {
        // Change button state
        surpriseBtn.innerHTML = '<span>Enjoy the Memories!</span>';
        surpriseBtn.style.pointerEvents = 'none';
        surpriseBtn.style.opacity = '0.7';

        // Play local audio seamlessly
        const bgMusic = new Audio('sitara.mp3');
        bgMusic.loop = true;
        bgMusic.play().catch(e => console.error("Audio playback failed:", e));

        // Fire confetti
        fireConfetti();

        // Show gallery section
        gallerySection.classList.add('visible');

        // Load media with a staggered delay for a cool effect
        gallery.innerHTML = ''; // clear if any

        media.forEach((src, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.style.animationDelay = `${index * 0.1}s`;

            if (src.toLowerCase().endsWith('.mp4')) {
                const video = document.createElement('video');
                video.src = src;
                video.autoplay = true;
                video.loop = true;
                video.muted = true;
                video.playsInline = true;
                item.appendChild(video);
            } else {
                const img = document.createElement('img');
                img.src = src;
                img.alt = `Memory ${index + 1}`;
                img.loading = 'lazy';
                item.appendChild(img);
            }

            gallery.appendChild(item);
        });

        // Scroll to gallery smoothly after a short delay
        setTimeout(() => {
            gallerySection.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    });
});
