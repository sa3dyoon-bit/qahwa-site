const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const themeBtn = document.getElementById("themeBtn");
const cartCount = document.getElementById("cartCount");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const mode = document.body.classList.contains("light") ? "light" : "dark";
    localStorage.setItem("theme", mode);
  });
}

function updateCartCount() {
  if (!cartCount) return;
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("mazagCart")) || [];
  } catch {
    cart = [];
  }
  const total = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  cartCount.textContent = String(total);
}

updateCartCount();