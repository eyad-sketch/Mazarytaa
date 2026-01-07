document.body.style.opacity = 0;
window.addEventListener("load", () => {
  document.body.style.transition = "1.2s ease";
  document.body.style.opacity = 1;
});


const navbar = document.querySelector(".navbar");
window.addEventListener("load", () => {
  setTimeout(() => navbar.classList.add("show"), 150);
});

let lastScroll = window.scrollY;
window.addEventListener("scroll", () => {
  const current = window.scrollY;
  if(current > lastScroll && current > 50) {
    navbar.style.transform = "translateY(-180px)";
    navbar.style.opacity = "0";
  } else {
    navbar.style.transform = "translateY(0)";
    navbar.style.opacity = "1";
  }
  lastScroll = current;
});


// REVEAL ON SCROLL
const cards = document.querySelectorAll('.product-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

// CART COUNT + PULSE
let count = 0;
const cartCount = document.getElementById('cart-count');

function pulse(el) {
  el.style.animation = 'cartPulse 0.6s ease';
  setTimeout(() => el.style.animation = '', 600);
}

document.querySelectorAll('.add').forEach(btn => {
  btn.addEventListener('click', () => {
    count++;
    cartCount.textContent = count;
    pulse(cartCount.parentElement);
  });
});

const glow = document.createElement("div");
glow.className = "glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", e => {
  glow.style.left = `${e.clientX - 200}px`;
  glow.style.top = `${e.clientY - 200}px`;
});

const products = {
  Faza3_Jersey: {
    name: "Faza3's Jersey" ,
    price: "250 Egp" ,
    desc: "Premium Quality Faza3's Jersey From The American Football Match" ,
  },
  Nafady_Jersey: {
    name: "Nafady's Jersey" ,
    price: "250 Egp" ,
    desc: "Premium Quality Nafady's Jersey From The American Football Match" ,
  },
  Alkaber_Jersey: {
    name: "Alkaber's Jersey" ,
    price: "250 Egp" ,
    desc: "Premium Quality Alkaber's Jersey From The American Football Match" ,
  },
  Hagras_Jersey: {
    name: "Hagras's Jersey" ,
    price: "250 Egp" ,
    desc: "Premium Quality Hagras's Jersey From The American Football Match" ,
  },
  Hazalom_Jersey: {
    name: "Hazalom's Jersey" ,
    price: "250 Egp" ,
    desc: "Premium Quality Hazalom's Jersey From The American Football Match" ,
 }
};
const params = new URLSearchParams(window.location.search);
const id = params.get("id");


if (products[id]) {
document.getElementById("productName").textContent = products[id].name;
document.getElementById("productPrice").textContent = products[id].price;
document.getElementById("productDesc").textContent = products[id].desc;
document.getElementById("productImage").src = products[id].image;
}

const heroText = document.querySelector(".title");
if (heroText) {
  const text = heroText.dataset.text || heroText.textContent;
  heroText.innerHTML = "Mazaryta Drops";
  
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

