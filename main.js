import { increment, reset, getCount } from './counter.js';

// Counter DOM
const countEl = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const resetBtn = document.getElementById('reset');

// Form DOM
const form = document.getElementById('welcomeForm');
const input = document.getElementById('username');
const message = document.getElementById('message');

// Initial counter display
countEl.textContent = getCount();

// Counter events
incrementBtn.addEventListener('click', () => {
    increment();
    countEl.textContent = getCount();
});

resetBtn.addEventListener('click', () => {
    reset();
    countEl.textContent = getCount();
});

// Form submit event
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const value = input.value.trim();

    if (value.length >= 3) {
        message.textContent = `Welcome, ${value}!`;
        message.className = 'success';
        input.value = ''; // clear input
    } else {
        message.textContent = 'Name must be at least 3 characters';
        message.className = 'error';
    }
});
