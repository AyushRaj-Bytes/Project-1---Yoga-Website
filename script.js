// Date:21Feb2026

let menuBtn = document.getElementById('menu-btn');
let navLinks = document.getElementById('nav-links');
let menuBtnIcon = document.querySelector('i');

menuBtn.addEventListener('click', () => {
     navLinks.classList.toggle("open");

     let isOpen = navLinks.classList.contains("open");
     menuBtnIcon.setAttribute(
          "class", 
          isOpen ? "ri-close-line" : "ri-menu-fill"
     );
});

navLinks.addEventListener('click', () => {
     navLinks.classList.remove("open");
     menuBtnIcon.setAttribute("class", "ri-menu-fill");
});

let scrollRevealOption = {
     distance: "500px", 
     origin: "bottom",
     duration: 1000,
};

ScrollReveal().reveal(".image img", {
     ...scrollRevealOption,
     origin: right,
})
ScrollReveal().reveal(".content h2", {
     ...scrollRevealOption,
     delay: 500,
})
ScrollReveal().reveal(".content h1", {
     ...scrollRevealOption,
     delay: 1000,
})
ScrollReveal().reveal(".content p", {
     ...scrollRevealOption,
     delay: 1500,
})
ScrollReveal().reveal(".btn", {
     ...scrollRevealOption,
     delay: 2000,
})
ScrollReveal().reveal(".socials li", {
     ...scrollRevealOption,
     delay: 2500,
     interval: 500,
})