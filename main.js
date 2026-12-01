
let count = 0;

const countElement = document.getElementById('count');

document.getElementById('plus1').addEventListener('click', () => {
    count = Math.min(count + 1, 15);
    countElement.textContent = count;
});

document.getElementById('minus1').addEventListener('click', () => {
    count = Math.max(count - 1, 0);
    countElement.textContent = count;
});

document.getElementById('plus5').addEventListener('click', () => {
    count = Math.min(count + 5, 15);
    countElement.textContent = count;
});

document.getElementById('minus5').addEventListener('click', () => {
    count = Math.max(count - 5, 0);
    countElement.textContent = count;
});

document.getElementById('reset').addEventListener('click', () => {
    count = 0;
    countElement.textContent = count;
});
