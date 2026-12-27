<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>كافيه المزاج - المنيو</title>
  <meta name="description" content="قائمة المشروبات الساخنة والباردة والمخبوزات في كافيه المزاج مع إمكانية الإضافة للسلة." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <header>
    <div class="wrap nav-bar">
      <a href="index.html" class="logo">كافيه المزاج</a>

      <button class="menu-btn" type="button" aria-label="القائمة" aria-expanded="false">القائمة</button>

      <nav class="nav-links" aria-label="القائمة الرئيسية">
        <a href="index.html">الرئيسية</a>
        <a href="menu.html" class="active" aria-current="page">المنيو</a>
        <a href="about.html">عن المكان</a>
        <a href="reservations.html">الحجز</a>
        <a href="contact.html">تواصل</a>
      </nav>

      <div class="nav-tools">
        <button id="themeBtn" type="button" aria-label="تغيير الوضع">الوضع</button>
        <a href="#cartBox" class="cart-btn">السلة (<span id="cartCount">0</span>)</a>
      </div>
    </div>
  </header>

  <main>
    <section class="sec">
      <div class="wrap">
        <h1>المنيو</h1>
        <p>ابحث عن صنف أو اختار قسم، وضيف اللي تحبه للسلة.</p>

        <div class="actions" style="margin-bottom: 20px;">
          <input id="searchInput" type="search" placeholder="ابحث بالاسم..." style="max-width: 260px; padding: 9px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.18); background: #221c18; color: #f5efe6; font-family: inherit;" />
          <button type="button" class="btn btn-sec filter-btn" data-cat="all">الكل</button>
          <button type="button" class="btn btn-sec filter-btn" data-cat="hot">ساخن</button>
          <button type="button" class="btn btn-sec filter-btn" data-cat="cold">بارد</button>
          <button type="button" class="btn btn-sec filter-btn" data-cat="bakery">مخبوزات</button>
        </div>

        <div id="menuList" class="cards"></div>
      </div>
    </section>

    <section id="cartBox" class="sec sec-muted">
      <div class="wrap">
        <div class="box">
          <h2>سلة الطلبات</h2>
          <div id="cartItems"></div>
          <p id="cartTotal" style="margin-top: 12px; font-weight: 800;"></p>
          <div class="actions">
            <button id="clearCartBtn" type="button" class="btn btn-sec">تفريغ السلة</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap foot-grid">
      <div>
        <h3>كافيه المزاج</h3>
        <p>مقهى يومي للقهوة والمخبوزات.</p>
      </div>
      <div>
        <h4>الصفحات</h4>
        <ul>
          <li><a href="index.html">الرئيسية</a></li>
          <li><a href="menu.html">المنيو</a></li>
          <li><a href="about.html">عن المكان</a></li>
          <li><a href="reservations.html">الحجز</a></li>
          <li><a href="contact.html">تواصل</a></li>
        </ul>
      </div>
      <div>
        <h4>المواعيد</h4>
        <p>يوميًا: 8 ص - 12 ص</p>
        <p>hello@mazagcafe.example</p>
      </div>
    </div>
  </footer>

  <script src="js/main.js"></script>
  <script src="js/menu.js"></script>
</body>
</html>