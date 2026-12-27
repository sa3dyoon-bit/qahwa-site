// قايمة الموبايل
var burger = document.querySelector(".burger");
var nav = document.querySelector("nav");
if (burger && nav) {
  burger.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// سلة بسيطة في localStorage
var drinks = [
  { id: 1, name: "قهوة تركي", cat: "hot", price: 35, img: "images/turkish.jpg" },
  { id: 2, name: "إسبريسو", cat: "hot", price: 45, img: "images/espresso.jpg" },
  { id: 3, name: "آيس لاتيه", cat: "cold", price: 65, img: "images/iced-latte.jpg" },
  { id: 4, name: "كولد برو", cat: "cold", price: 75, img: "images/cold-brew.jpg" },
  { id: 5, name: "كيكة تمر", cat: "food", price: 50, img: "images/cake.jpg" }
];

function getCart() {
  try { return JSON.parse(localStorage.getItem("qahwa_cart")) || []; }
  catch (e) { return []; }
}

function setCart(data) {
  localStorage.setItem("qahwa_cart", JSON.stringify(data));
  showCart();
}

function showCart() {
  var box = document.getElementById("cartList");
  var count = document.getElementById("cartCount");
  var cart = getCart();
  var totalQty = 0;
  var totalPrice = 0;

  for (var i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
    totalPrice += cart[i].qty * cart[i].price;
  }
  if (count) count.textContent = totalQty;
  if (!box) return;

  if (cart.length === 0) {
    box.innerHTML = "<p>السلة فاضية.</p>";
    return;
  }
  var html = "";
  for (var j = 0; j < cart.length; j++) {
    html += "<p>" + cart[j].name + " x" + cart[j].qty + " — " + (cart[j].qty * cart[j].price) + " ج.م</p>";
  }
  html += "<p><strong>الإجمالي: " + totalPrice + " ج.م</strong></p>";
  box.innerHTML = html;
}

// عرض وفلترة المنيو
var menuBox = document.getElementById("menuBox");
var currentCat = "all";
var searchBox = document.getElementById("searchBox");

function drawMenu() {
  if (!menuBox) return;
  var q = searchBox ? searchBox.value.trim().toLowerCase() : "";
  var out = "";

  for (var i = 0; i < drinks.length; i++) {
    var d = drinks[i];
    if (currentCat !== "all" && d.cat !== currentCat) continue;
    if (q && d.name.toLowerCase().indexOf(q) === -1) continue;

    out += '<div class="item">' +
      '<img src="' + d.img + '" alt="' + d.name + '">' +
      '<h3>' + d.name + '</h3>' +
      '<p class="price">' + d.price + ' ج.م</p>' +
      '<button class="btn addBtn" data-id="' + d.id + '">أضف</button>' +
      '</div>';
  }
  menuBox.innerHTML = out || "<p>مفيش نتيجة.</p>";

  var btns = menuBox.querySelectorAll(".addBtn");
  for (var b = 0; b < btns.length; b++) {
    btns[b].addEventListener("click", function () {
      var id = Number(this.getAttribute("data-id"));
      var item = drinks.find(function (x) { return x.id === id; });
      if (!item) return;
      var cart = getCart();
      var found = cart.find(function (x) { return x.id === id; });
      if (found) found.qty += 1;
      else cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
      setCart(cart);
    });
  }
}

var filterBtns = document.querySelectorAll("[data-cat]");
for (var f = 0; f < filterBtns.length; f++) {
  filterBtns[f].addEventListener("click", function () {
    currentCat = this.getAttribute("data-cat");
    drawMenu();
  });
}
if (searchBox) searchBox.addEventListener("input", drawMenu);

var clearBtn = document.getElementById("clearCart");
if (clearBtn) clearBtn.addEventListener("click", function () { setCart([]); });

// تحقق بسيط من فورم الحجز
var bookForm = document.getElementById("bookForm");
if (bookForm) {
  bookForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var nameEl = document.getElementById("bName");
    var mailEl = document.getElementById("bMail");
    var dateEl = document.getElementById("bDate");
    var ok = true;

    document.getElementById("nameErr").textContent = "";
    document.getElementById("mailErr").textContent = "";
    document.getElementById("dateErr").textContent = "";
    document.getElementById("bookOk").textContent = "";

    if (!nameEl.value.trim()) {
      document.getElementById("nameErr").textContent = "اكتب اسمك.";
      ok = false;
    }
    var mail = mailEl.value.trim();
    if (mail.indexOf("@") === -1 || mail.indexOf(".") === -1) {
      document.getElementById("mailErr").textContent = "إيميل غير صحيح.";
      ok = false;
    }
    if (!dateEl.value) {
      document.getElementById("dateErr").textContent = "اختار اليوم.";
      ok = false;
    }
    if (ok) {
      document.getElementById("bookOk").textContent = "تم تسجيل الحجز ليوم " + dateEl.value + ".";
      bookForm.reset();
    }
  });
}

drawMenu();
showCart();