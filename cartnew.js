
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
const heroText = document.querySelector("gradient-part");
if (heroText) {
  const text = heroText.dataset.text || heroText.textContent;
  heroText.innerHTML = "Your Cart";
  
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

  function renderCart() {
    const cart = getCart();
    const container = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty.</p>";
      totalEl.textContent = "";
      return;
    }

    cart.forEach(item => {
      total += item.price * item.qty;

      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${item.image}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>${item.price} EGP</p>
        </div>
        <div class="qty">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="remove" onclick="removeItem(${item.id})">Remove</button>
      `;
      container.appendChild(div);
    });

    totalEl.textContent = `Total: ${total} EGP`;
  }

  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      removeItem(id);
    } else {
      saveCart(cart);
      renderCart();
    }
  }

  function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    renderCart();
  }

  renderCart();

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
