const container = document.querySelector('.project-container');

const next = document.getElementById('next');
const prev = document.getElementById('prev');

next.addEventListener('click', () => {
    container.scrollBy({
        left: 360,
        behavior: 'smooth'
    });
});

prev.addEventListener('click', () => {
    container.scrollBy({
        left: -360,
        behavior: 'smooth'
    });
});