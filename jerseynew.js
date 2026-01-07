
/* ===============================
   PAGE FADE IN
================================ */
document.body.style.opacity = 0;
window.addEventListener("load", () => {
  document.body.style.transition = "1.2s ease";
  document.body.style.opacity = 1;
});

/* ===============================
   HERO TEXT ANIMATION
================================ */
const heroText = document.querySelector(".gradient-part");
if (heroText) {
  const text = heroText.dataset.text || heroText.textContent;
  heroText.innerHTML = "Mazaryta";
  
  [...text].forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.display = "inline-block";
    span.style.opacity = "0";
    span.style.transform = "translateY(50px)";
    span.style.transition = "0.6s ease";
    span.style.transitionDelay = `${i * 0.07}s`;
    heroText.appendChild(span);

    requestAnimationFrame(() => {
      span.style.opacity = "1";
      span.style.transform = "translateY(0)";
    });
  });
}

/* ===============================
   CARD SCROLL REVEAL
================================ */
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".card").forEach(card => cardObserver.observe(card));

/* ===============================
   NAVBAR SLIDE & SCROLL HIDE
================================ */
const navbar = document.querySelector(".navbar");
window.addEventListener("load", () => {
  setTimeout(() => navbar.classList.add("show"), 150);
});

let lastScroll = window.scrollY;
window.addEventListener("scroll", () => {
  const current = window.scrollY;
  if(current > lastScroll && current > 50) {
    navbar.style.transform = "translateY(-120px)";
    navbar.style.opacity = "0";
  } else {
    navbar.style.transform = "translateY(0)";
    navbar.style.opacity = "1";
  }
  lastScroll = current;
});

/* ===============================
   CART PULSE EFFECT
================================ */
const cartCount = document.getElementById("cart-count");
const cartBtn = document.querySelector(".cart-btn");

if(cartCount && cartBtn){
  const observer = new MutationObserver(()=>{
    if(parseInt(cartCount.innerText) > 0){
      cartBtn.style.animation = "cartPulse 1.8s infinite";
    } else {
      cartBtn.style.animation = "";
    }
  });
  observer.observe(cartCount, {childList:true});
}

/* ===============================
   CURSOR GLOW
================================ */
const glow = document.createElement("div");
glow.className = "glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", e => {
  glow.style.left = `${e.clientX - 200}px`;
  glow.style.top = `${e.clientY - 200}px`;
});

/* ===============================
   CART SYSTEM (localStorage)
================================ */
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.textContent = count;
}

/* ADD TO CART */
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
}

/* INIT */
document.addEventListener("DOMContentLoaded", updateCartCount);


  /* SCROLL REVEAL */
  const jerseyCards = document.querySelectorAll(".jersey-card");
  const jerseyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  jerseyCards.forEach(card => jerseyObserver.observe(card));

const products = [
{
    id: 1,
    name: "Alkaber's Jersey" ,
    price: 250,
    image: "Alkaber football tee.png",
    desc: "Premium Quality Alkaber's Jersey From The American Football Match" ,
},


{
    id: 2,
    name: "Faza3's Jersey" ,
    price: 250,
    image:"Faza3 tee.jpeg",
    desc: "Premium Quality Faza3's Jersey From The American Football Match" ,
},

{
    id: 3,
    name: "Hagras Jersey" ,
    price: 250,
    image:"Hagras football.jpeg",
    desc: "Premium Quality Hagras's Jersey From The American Football Match" ,
},


{
    id: 4,
    name: "Hazalom's Jersey" ,
    price: 250,
    Image:"Hazalom football.jpeg",
    desc: "Premium Quality Hazalom's Jersey From The American Football Match" ,
},
];
