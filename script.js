const intro = document.getElementById('intro');
const content = document.getElementById('content');
const openBtn = document.getElementById('open-btn');

openBtn.addEventListener('click', () => {
    // Elegant fade out of the intro screen
    intro.classList.add('fade-out');
    
    // Switch elements after fade out finishes
    setTimeout(() => {
        intro.classList.add('hidden');
        content.classList.remove('hidden');
        
        // requestAnimationFrame guarantees display: block computes before we transition opacity
        requestAnimationFrame(() => {
            content.classList.add('active');
        });
        
        // Trigger high-end continuous confetti sequence
        fireConfetti();
    }, 400); // 400ms matches the fade-out CSS transition easily
});

function fireConfetti() {
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    // Use a loop to shoot continuous confetti from the edges flawlessly
    (function frame() {
        // Shoot from left edge
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff007f', '#7928ca', '#00b3ff', '#ffffff'] // Matching the glassy orbs
        });
        
        // Shoot from right edge
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff007f', '#7928ca', '#00b3ff', '#ffffff']
        });

        // Loop until duration runs out
        if (Date.now() < animationEnd) {
            requestAnimationFrame(frame);
        }
    }());
}
