const panel = document.querySelector('.status-panel');
const status = document.querySelector('.status-text');
const count = document.querySelector('.click-count');
const themeButton = document.querySelector('.theme-button');
const initialText = status.textContent;
let clicks = 0;

document.querySelector('.status-button').addEventListener('click', () => {
    status.textContent = 'Практическая работа выполнена!';
    panel.classList.add('completed');
    clicks += 1;
    count.textContent = clicks;
});

document.querySelector('.reset-button').addEventListener('click', () => {
    status.textContent = initialText;
    panel.classList.remove('completed');
    clicks = 0;
    count.textContent = clicks;
});

themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeButton.setAttribute('aria-pressed', String(isDark));
});
