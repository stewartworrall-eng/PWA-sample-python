// Register the service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('Service Worker registered'))
            .catch(() => console.log('Service Worker registration failed'));
    });
}

// Click counter functionality
let count = 0;
const countDisplay = document.getElementById('count');
const clickBtn = document.getElementById('clickBtn');
const resetBtn = document.getElementById('resetBtn');

// Load count from localStorage
function loadCount() {
    const saved = localStorage.getItem('clickCount');
    if (saved) {
        count = parseInt(saved);
        updateDisplay();
    }
}

// Save count to localStorage
function saveCount() {
    localStorage.setItem('clickCount', count);
}

// Update the display
function updateDisplay() {
    countDisplay.textContent = count;
}

// Handle click button
clickBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
    saveCount();
});

// Handle reset button
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
    saveCount();
});

// Load count on page load
loadCount();


