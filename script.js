const swiper = new Swiper('.sub-container', {
  // Optional parameters
  loop: true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay:3000.
  },
//   // responsive breaks
//   breakpoints: {
//     0:{
//         slidesPerView: 1
//     },
//     768:{
//         slidesPerView: 2
//     },
//     1024:{
//         slidesPerView: 3
//     }
//   }

});


const build = document.querySelector(".build");
const header = document.querySelector(".header");
const menu = document.querySelector(".menu");
//const build = document.querySelector(".build");
const close = document.querySelector(".close");

close.addEventListener("click", function() {
    header.classList.add("collapse");
    build.classList.remove("collapse");
    
});

menu.addEventListener("click", function() {
    header.classList.toggle("collapse");
    build.classList.remove("collapse");
});
