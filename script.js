// Birthday Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    createStars();
    createSparkles();
    createFallingStars();
    setupButton();
    setupMuteButton();
});

// Create white stars with black outlines scattered across the page
function createStars() {
    const starsContainer = document.querySelector('.stars-container');
    const numStars = 200; // Increased for full coverage
    
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position across full scrollable area (300vh)
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 300 + '%'; // Cover full scrollable area
        
        // Random animation delay
        star.style.animationDelay = Math.random() * 3 + 's';
        
        // Random size variation
        const size = 15 + Math.random() * 10;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        starsContainer.appendChild(star);
    }
}

// Create silver twinkling sparkles
function createSparkles() {
    const sparklesContainer = document.querySelector('.sparkles-container');
    const numSparkles = 120; // Increased for full coverage
    
    for (let i = 0; i < numSparkles; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        // Random position across full scrollable area (300vh)
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 300 + '%'; // Cover full scrollable area
        
        // Random animation delay and duration
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (1 + Math.random() * 2) + 's';
        
        sparklesContainer.appendChild(sparkle);
    }
}

// Create continuous falling silver stars
function createFallingStars() {
    const sparklesContainer = document.querySelector('.sparkles-container');
    
    // Create initial falling stars
    for (let i = 0; i < 8; i++) { // More initial stars
        createSingleFallingStar(sparklesContainer);
    }
    
    // Continue creating falling stars every 500ms (much more frequent)
    setInterval(() => {
        createSingleFallingStar(sparklesContainer);
    }, 500);
}

function createSingleFallingStar(container) {
    const fallingStar = document.createElement('div');
    fallingStar.className = 'falling-star';
    
    // Random horizontal position
    fallingStar.style.left = Math.random() * 100 + '%';
    fallingStar.style.top = '-20px';
    
    // Random size (various star sizes)
    const size = 6 + Math.random() * 12; // 6px to 18px
    fallingStar.style.width = size + 'px';
    fallingStar.style.height = size + 'px';
    
    // Random animation duration (longer for smoother effect)
    const duration = 4 + Math.random() * 3; // 4-7 seconds
    fallingStar.style.animationDuration = duration + 's';
    
    // Random silver/white variation
    if (Math.random() < 0.5) {
        fallingStar.style.background = '#c0c0c0';
        fallingStar.style.border = '1px solid #ffffff';
    } else {
        fallingStar.style.background = '#ffffff';
        fallingStar.style.border = '1px solid #c0c0c0';
    }
    
    container.appendChild(fallingStar);
    
    // Remove star after animation
    setTimeout(() => {
        if (fallingStar.parentNode) {
            fallingStar.parentNode.removeChild(fallingStar);
        }
    }, duration * 1000);
}

// Setup the memories button
function setupButton() {
    const button = document.getElementById('memoriesBtn');
    const timeline = document.getElementById('timeline');
    
    button.addEventListener('click', function() {
        // Play background music
        const bgMusic = document.getElementById('bgMusic');
        bgMusic.volume = 0.7; // Set volume to 70%
        bgMusic.play().catch(e => {
            console.log('Audio play failed:', e);
        });
        
        // Show mute button
        const muteButton = document.getElementById('muteButton');
        muteButton.classList.add('show');
        
        // Create confetti animation
        createConfetti();
        
        // Create crazy falling stars
        createCrazyFallingStars();
        
        // Enable scrolling and expand body when button is clicked
        document.body.classList.add('expanded');
        
        // Show loading message first
        const loadingMessage = document.getElementById('loadingMessage');
        loadingMessage.classList.add('show');
        
        // Show timeline with animation
        timeline.classList.add('show');
        
        // Show final message
        const finalMessage = document.querySelector('.final-message');
        finalMessage.style.display = 'block';
        
        // Hide loading message and animate timeline items after a delay
        setTimeout(() => {
            loadingMessage.style.opacity = '0';
            setTimeout(() => {
                loadingMessage.style.display = 'none';
            }, 500);
            animateTimelineItems();
        }, 2000); // Show loading message for 2 seconds
        
        // Hide button after click
        button.style.display = 'none';
    });
}

// Create crazy falling stars when button is clicked
function createCrazyFallingStars() {
    const sparklesContainer = document.querySelector('.sparkles-container');
    
    // Create lots of falling stars rapidly and smoothly
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            createSingleFallingStar(sparklesContainer);
        }, i * 5); // Create one every 5ms for ultra-smooth effect
    }
    
    // Add another wave for extra intensity
    setTimeout(() => {
        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                createSingleFallingStar(sparklesContainer);
            }, i * 8);
        }
    }, 500);
    
    // Add a third wave
    setTimeout(() => {
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                createSingleFallingStar(sparklesContainer);
            }, i * 10);
        }
    }, 1000);
}

// Animate timeline items appearing one by one
function animateTimelineItems() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('show');
        }, index * 200); // Restored to original timing
    });
}

// Create confetti animation
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const numConfetti = 200;
    
    for (let i = 0; i < numConfetti; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random horizontal position
        confetti.style.left = Math.random() * 100 + '%';
        
        // Random animation delay
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        // Random horizontal drift
        const drift = (Math.random() - 0.5) * 200;
        confetti.style.setProperty('--drift', drift + 'px');
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 3000);
    }
}

// Add some interactive sparkles on mouse move
document.addEventListener('mousemove', function(e) {
    if (Math.random() < 0.1) { // 10% chance
        createMouseSparkle(e.clientX, e.clientY);
    }
});

function createMouseSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.zIndex = '1000';
    sparkle.style.animationDuration = '1s';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 1000);
}

// Add some floating animation to characters
function animateCharacters() {
    const characters = document.querySelectorAll('.character');
    
    characters.forEach((character, index) => {
        // Random floating animation
        const floatDuration = 3 + Math.random() * 2; // 3-5 seconds
        const floatDistance = 10 + Math.random() * 20; // 10-30px
        
        character.style.animation = `float ${floatDuration}s ease-in-out infinite`;
        character.style.setProperty('--float-distance', floatDistance + 'px');
    });
}

// Add floating keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(var(--float-distance)); }
    }
`;
document.head.appendChild(style);

// Start character animation after a short delay
setTimeout(animateCharacters, 1000);

// Add some extra sparkles periodically
setInterval(() => {
    if (Math.random() < 0.3) { // 30% chance every 2 seconds
        createRandomSparkle();
    }
}, 2000);

function createRandomSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDuration = (1 + Math.random()) + 's';
    
    document.querySelector('.sparkles-container').appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 2000);
}

// Setup mute button functionality
function setupMuteButton() {
    const muteButton = document.getElementById('muteButton');
    const bgMusic = document.getElementById('bgMusic');
    const muteText = muteButton.querySelector('.mute-text');
    
    muteButton.addEventListener('click', function() {
        if (bgMusic.paused) {
            // Resume playing
            bgMusic.play().catch(e => {
                console.log('Audio play failed:', e);
            });
            muteButton.classList.remove('muted');
            muteText.textContent = "Mute the song if you'd like";
        } else {
            // Pause playing
            bgMusic.pause();
            muteButton.classList.add('muted');
            muteText.textContent = "Unmute the song if you'd like";
        }
    });
}
