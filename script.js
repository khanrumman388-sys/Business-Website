// Navbar Background Change On Scroll

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    navbar.style.background = "rgba(0,0,0,0.9)";
    navbar.style.boxShadow = "0 0 20px rgba(0,0,0,0.5)";

  }else{

    navbar.style.background = "rgba(0,0,0,0.4)";
    navbar.style.boxShadow = "none";

  }

});


// Smooth Fade Animation On Scroll

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", revealSections);

function revealSections(){

  sections.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(sectionTop < windowHeight - 100){

      section.style.opacity = "1";
      section.style.transform = "translateY(0)";

    }

  });

}

sections.forEach(section => {

  section.style.opacity = "0";
  section.style.transform = "translateY(100px)";
  section.style.transition = "1s";

});

revealSections();


// Menu Card Hover Animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.transform = "translateY(-15px) scale(1.03)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = "translateY(0) scale(1)";

  });

});


// Typing Effect

const text = "Welcome To Luxury Foodie Restaurant";
const typingText = document.querySelector(".hero h1");

let index = 0;

function typeEffect(){

  if(index < text.length){

    typingText.innerHTML += text.charAt(index);
    index++;

    setTimeout(typeEffect, 80);

  }

}

// Uncomment this if you want typing effect
// typingText.innerHTML = "";
// typeEffect();


// Button Click Animation

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

  button.addEventListener("click", function(e){

    let x = e.clientX - e.target.offsetLeft;
    let y = e.clientY - e.target.offsetTop;

    let ripple = document.createElement("span");

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    ripple.classList.add("ripple");

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);

  });

});


// Contact Form Message

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Your Message Has Been Sent Successfully!");

  form.reset();

});


// Auto Changing Hero Background

const hero = document.querySelector(".hero");

const backgrounds = [

  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop"

];

let bgIndex = 0;

setInterval(() => {

  bgIndex++;

  if(bgIndex >= backgrounds.length){

    bgIndex = 0;

  }

  hero.style.background = `
    linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.7)),
    url('${backgrounds[bgIndex]}')
  `;

  hero.style.backgroundSize = "cover";
  hero.style.backgroundPosition = "center";

}, 5000);