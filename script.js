const questions = document.querySelectorAll('.question');

questions.forEach((item) => {
  item.addEventListener('click', () => {
    const next = item.nextElementSibling;
    const isVisible = next.classList.toggle('visible');
    next.style.maxHeight = isVisible ? `${next.scrollHeight}px` : '0px';

    const icone = item.lastElementChild;
    icone.classList.toggle('fa-chevron-up');
  });
});
