// Initialize AOS
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    mirror: false
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
        document.body.classList.remove('loading');
    }, 500);
});

// Audio Control
const audio = document.getElementById('bg-music');
const toggleBtn = document.getElementById('toggle-music');
let isPlaying = false;

toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        toggleBtn.innerHTML = '<span>🎵 Play Music</span>';
    } else {
        audio.play().catch(error => {
            console.log("Audio play failed:", error); 
        });
        toggleBtn.innerHTML = '<span>⏸️ Pause Music</span>';
    }
    isPlaying = !isPlaying;
});

// Floating Hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    document.querySelector('.floating-hearts').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);

// Typewriter Effect
const textElement = document.getElementById('typewriter-text');
const text = `My Dearest,

From the moment I met you, my life has been filled with colors I never knew existed. You are the melody to my heart's song and the peace in my chaotic world.

Every smile you share lights up my darkest days. Every laugh is a symphony I want to replay forever.

On this special day, I just want to remind you how incredibly loved you are. You are my today and all of my tomorrows.

Happy Valentine's Day, my love.`;

let index = 0;

function typeWriter() {
    if (index < text.length) {
        textElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50); 
    }
}

// Trigger Typewriter on Scroll
const letterSection = document.getElementById('letter');
let typed = false;

window.addEventListener('scroll', () => {
    const sectionPos = letterSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos && !typed) {
        typeWriter();
        typed = true;
    }
});

// Countdown Timer
// Set date to next Valentine's Day (Feb 14 of next year) or upcoming Anniversary
const targetDate = new Date('February 14, 2027 00:00:00').getTime();

const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days < 10 ? '0' + days : days;
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

    if (distance < 0) {
        clearInterval(timer);
        document.getElementById('countdown-timer').innerHTML = "<h2>It's Time! ❤️</h2>";
    }
}, 1000);

// Final Surprise
const surpriseBtn = document.getElementById('final-btn');
const popup = document.getElementById('popup');
const closePopup = document.querySelector('.close-popup');

surpriseBtn.addEventListener('click', () => {
    // Confetti
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    // Show Popup
    setTimeout(() => {
        popup.classList.add('show');
    }, 500);
});

closePopup.addEventListener('click', () => {
    popup.classList.remove('show');
});

// Close popup on outside click
window.addEventListener('click', (e) => {
    if (e.target == popup) {
        popup.classList.remove('show');
    }
});
