// POPUP IMAGE
const cards = document.querySelectorAll('.card img');
const popup = document.getElementById('popup');
const popupImg = document.getElementById('popup-img');
const close = document.getElementById('close');

cards.forEach(img => {
  img.addEventListener('click', () => {
    popup.style.display = "flex";
    popupImg.src = img.src;
  });
});

close.onclick = () => popup.style.display = "none";

// FILTER
const buttons = document.querySelectorAll('.filter button');
const cardsAll = document.querySelectorAll('.card');

buttons.forEach(btn => {
  btn.onclick = () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cardsAll.forEach(card => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }
});

// SCROLL ANIMATION
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  reveals.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add('active');
    }
  });
});
