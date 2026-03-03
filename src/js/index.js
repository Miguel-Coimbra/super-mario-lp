const botaoTrailer = document.querySelector('.trailer-button');
const modal = document.querySelector('.modal');
const botaoFecharModal = document.querySelector('.modal-close');
const video = document.getElementById('video');
const linkDoVideo = video.src;

function alternarModal() {
    modal.classList.toggle('open');
};

botaoTrailer.addEventListener('click', () => {
    alternarModal();
    video.setAttribute("src", linkDoVideo)
});

botaoFecharModal.addEventListener('click', () => {
    alternarModal();
    video.setAttribute("src", "");
});