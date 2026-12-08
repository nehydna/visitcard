const btnPrev = document.querySelector('.prev');
const btnNext = document.querySelector('.next');
const images = document.querySelectorAll('.photos img');

let i = 0;

function setActiveImage(index) {
    images[index].className = 'photos-active';
    images[index].style.zIndex = '1';
}

function clearActiveImage(index) {
    images[index].className = '';
    images[index].style.zIndex = '0';
}

btnPrev?.addEventListener('click', function () {
    clearActiveImage(i);
    i--;
    if (i < 0) {
        i = images.length - 1;
    }
    setActiveImage(i);
});

btnNext?.addEventListener('click', function () {
    clearActiveImage(i);
    i++;
    if (i >= images.length) {
        i = 0;
    }
    setActiveImage(i);
});
