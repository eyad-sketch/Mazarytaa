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
    navbar.style.transform = "translateY(-120px)";
    navbar.style.opacity = "0";
  } else {
    navbar.style.transform = "translateY(0)";
    navbar.style.opacity = "1";
  }
  lastScroll = current;
});

const glow = document.createElement("div");
glow.className = "glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", e => {
  glow.style.left = `${e.clientX - 200}px`;
  glow.style.top = `${e.clientY - 200}px`;
});

  const aboutCards = document.querySelectorAll(".about-card");
  const aboutObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  aboutCards.forEach(card => aboutObserver.observe(card));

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
