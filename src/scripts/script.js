const sideBar = document.getElementById("cities-list");
const menu = document.getElementsByClassName("header-navigation")[0];
const citiesSection = document.getElementById("cities");
const burguerMenu = document.getElementById("burguer-menu");
const burguerSpan = burguerMenu.querySelector("#burguer-menu span");

burguerMenu.addEventListener("click", () => {
  burguerMenu.classList.toggle("active");
  burguerSpan.classList.toggle("active");
  sideBar.classList.toggle("enter");
});

if (citiesSection && sideBar && menu) {
  const toggleColorHeader = new IntersectionObserver(
    (element) => {
      element.forEach((e) => {
        if (e.isIntersecting) {
          sideBar.classList.add("dark-theme");
          menu.classList.add("dark-theme");
        } else if (!e.isIntersecting) {
          sideBar.classList.remove("dark-theme");
          menu.classList.remove("dark-theme");
        }
      });
    },
    { threshold: 0.1 }
  );

  toggleColorHeader.observe(citiesSection);
}

const cards = document.querySelectorAll('.cards');

const enterInScreen = new IntersectionObserver((entries) => {
  entries.forEach(element => {
    if (element.isIntersecting) {
      element.target.classList.remove('exit');
      element.target.classList.add('enter');
    } else {
      element.target.classList.remove('enter');
      element.target.classList.add('exit');
    }
  });
}, {
  threshold: 0.9
});

cards.forEach(card => {
  enterInScreen.observe(card);
});

const welcomeSection = document.querySelector(".welcome-section");
const waves = welcomeSection.querySelector("svg");
const text = welcomeSection.querySelector(".container-text");
function paralaxEffect(...elements){
  window.addEventListener('scroll', () => {
     const scrollPosition = window.scrollY;
      elements.forEach(e => {
        e.style.transform = `translateY(${scrollPosition * 0.5}px)`;

      })
  })
}

paralaxEffect(waves, text)
