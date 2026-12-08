(() => {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 1200000;
  const CART_STORAGE_KEY = "panjool_cart_v1";

  const STAR_ICON_SVG =
    '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

  const CART_EMPTY_ICON_SVG =
    '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>';

  const PRODUCTS = [
    {
      id: "dog-salmon-food",
      title: "غذای خشک سگ بالغ (سالمون و برنج)",
      category: "dog",
      categoryLabel: "غذای سگ",
      price: 980000,
      oldPrice: 1150000,
      rating: "۴.۹",
      badge: "پرفروش",
      badgeType: "hot",
      image: "assets/product-food.jpg",
      desc: "سرشار از امگا ۳ و پروتئین طبیعی برای سلامت پوست، مو و مفاصل سگ‌های بالغ."
    },
    {
      id: "cat-sterilised-pack",
      title: "غذای گربه استرلایزد + کاسه سرامیکی",
      category: "cat",
      categoryLabel: "غذای گربه",
      price: 890000,
      oldPrice: 1020000,
      rating: "۴.۹",
      badge: "جدید",
      badgeType: "new",
      image: "assets/product-cat.jpg",
      desc: "فرمول کم‌چرب و ضد گلوله‌مو ویژه گربه‌های عقیم‌شده به همراه کاسه ضدحساسیت."
    },
    {
      id: "organic-toy-collar-set",
      title: "ست قلاده نخی و طناب دندانی کنفی",
      category: "toys",
      categoryLabel: "اسباب‌بازی و لوازم",
      price: 420000,
      oldPrice: null,
      rating: "۴.۸",
      badge: "محبوب",
      badgeType: "",
      image: "assets/product-toys.jpg",
      desc: "طناب بافته ارگانیک مناسب بازی و سلامت دندان به همراه قلاده سبک و قابل تنظیم."
    },
    {
      id: "oatmeal-pet-shampoo",
      title: "شامپو گیاهی جو دوسر و آلوئه‌ورا",
      category: "care",
      categoryLabel: "بهداشت و مراقبت",
      price: 360000,
      oldPrice: 430000,
      rating: "۴.۹",
      badge: "۱۶٪ تخفیف",
      badgeType: "hot",
      image: "assets/product-care.jpg",
      desc: "ضدخارش و فاقد سولفات، ایده‌آل برای شست‌وشوی ملایم پوست‌های حساس سگ و گربه."
    },
    {
      id: "baked-bone-treats",
      title: "تشویقی استخوانی تنوری مرغ و سبزیجات",
      category: "dog",
      categoryLabel: "تشویقی سگ",
      price: 245000,
      oldPrice: null,
      rating: "۴.۷",
      badge: "",
      badgeType: "",
      image: "assets/product-food.jpg",
      desc: "بدون مواد نگهدارنده و شکر افزوده؛ گزینه‌ای عالی برای آموزش و جایزه روزانه."
    },
    {
      id: "cat-sisal-scratcher",
      title: "اسکرچر کنفی و ست بازی بچه‌گربه",
      category: "cat",
      categoryLabel: "لوازم گربه",
      price: 680000,
      oldPrice: 760000,
      rating: "۴.۸",
      badge: "پیشنهاد ویژه",
      badgeType: "new",
      image: "assets/product-cat.jpg",
      desc: "الیاف کنف طبیعی با دوام بالا برای تخلیه انرژی و محافظت از مبلمان منزل."
    },
    {
      id: "cat-teaser-wand",
      title: "میله بازی چوبی پردار با توپ نمدی",
      category: "toys",
      categoryLabel: "اسباب‌بازی",
      price: 195000,
      oldPrice: null,
      rating: "۴.۹",
      badge: "",
      badgeType: "",
      image: "assets/product-toys.jpg",
      desc: "تحریک غریزه شکار و افزایش تحرک روزانه گربه‌های خانگی با متریال کاملاً ایمن."
    },
    {
      id: "grooming-brush-kit",
      title: "ست برس چوبی گره‌بازکن و حوله کتان",
      category: "care",
      categoryLabel: "آرایش و بهداشت",
      price: 510000,
      oldPrice: 590000,
      rating: "۴.۸",
      badge: "موجود",
      badgeType: "",
      image: "assets/product-care.jpg",
      desc: "کاهش ریزش مو تا ۶۰٪ و خشک‌کردن سریع بدون ایجاد الکتریسیته ساکن."
    }
  ];

  // State
  let activeFilter = "all";
  let searchQuery = "";
  let cart = loadCart();

  // DOM Elements
  const siteHeader = document.getElementById("siteHeader");
  const mainNav = document.getElementById("mainNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  const productsGrid = document.getElementById("productsGrid");
  const productsEmptyState = document.getElementById("productsEmptyState");
  const productSearch = document.getElementById("productSearch");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const categoryJumpBtns = document.querySelectorAll("[data-category-jump]");

  const cartToggleBtn = document.getElementById("cartToggleBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartCount = document.getElementById("cartCount");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const shippingProgressText = document.getElementById("shippingProgressText");
  const shippingProgressBar = document.getElementById("shippingProgressBar");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const bookingModal = document.getElementById("bookingModal");
  const closeBookingBtn = document.getElementById("closeBookingBtn");
  const openBookingBtns = document.querySelectorAll("[data-open-booking]");
  const bookingForm = document.getElementById("bookingForm");

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterInput = document.getElementById("newsletterInput");
  const newsletterFeedback = document.getElementById("newsletterFeedback");
  const promoBtns = document.querySelectorAll("[data-code]");
  const toastContainer = document.getElementById("toastContainer");
  const scrollProgress = document.getElementById("scrollProgress");
  const parallaxItems = document.querySelectorAll("[data-parallax]");
  const counterItems = document.querySelectorAll("[data-counter]");
  const navLinks = Array.from(mainNav.querySelectorAll("a[href^='#']"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;

  // Helpers
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toPersianDigits(value) {
    const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
  }

  function formatToman(amount) {
    return `${toPersianDigits(amount.toLocaleString("en-US"))} تومان`;
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "opacity 0.18s ease, transform 0.18s ease";
      setTimeout(() => toast.remove(), 200);
    }, 2800);
  }

  // Render Products
  function renderProducts() {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((product) => {
      const matchesFilter = activeFilter === "all" || product.category === activeFilter;
      const matchesSearch =
        !normalizedQuery ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.desc.toLowerCase().includes(normalizedQuery) ||
        product.categoryLabel.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = "";
      productsEmptyState.hidden = false;
      return;
    }

    productsEmptyState.hidden = true;
    productsGrid.innerHTML = filtered
      .map((product, index) => {
        const badgeHtml = product.badge
          ? `<span class="product-badge ${escapeHtml(product.badgeType)}">${escapeHtml(product.badge)}</span>`
          : "";
        const oldPriceHtml = product.oldPrice
          ? `<span class="old-price">${formatToman(product.oldPrice)}</span>`
          : "";
        const delayMs = Math.min(index, 7) * 55;

        return `
          <article class="product-card spotlight-card" data-reveal style="--reveal-delay: ${delayMs}ms">
            <div class="product-media">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" loading="lazy" />
              ${badgeHtml}
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>${escapeHtml(product.categoryLabel)}</span>
                <span class="product-rating">${STAR_ICON_SVG}<span>${escapeHtml(product.rating)}</span></span>
              </div>
              <h3 class="product-title">${escapeHtml(product.title)}</h3>
              <p class="product-desc">${escapeHtml(product.desc)}</p>
              <div class="product-footer">
                <div class="product-price">
                  ${oldPriceHtml}
                  <strong>${formatToman(product.price)}</strong>
                </div>
                <button type="button" class="add-to-cart-btn" data-add-id="${escapeHtml(product.id)}">
                  افزودن به سبد
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    observeRevealElements(productsGrid.querySelectorAll("[data-reveal]"));
  }

  function observeRevealElements(elements) {
    if (!elements || elements.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
    }

    elements.forEach((el) => revealObserver.observe(el));
  }

  function animateCounter(el) {
    const target = Number(el.dataset.counter);
    const decimals = Number(el.dataset.decimals || 0);
    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      const text = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString("en-US");
      el.textContent = toPersianDigits(text);
      return;
    }

    const duration = 950;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString("en-US");
      el.textContent = toPersianDigits(formatted);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    if (counterItems.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counterItems.forEach((el) => animateCounter(el));
      return;
    }

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counterItems.forEach((el) => counterObserver.observe(el));
  }

  function updateScrollEffects() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollRatio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    siteHeader.classList.toggle("scrolled", scrollY > 12);

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${scrollRatio})`;
    }

    if (!prefersReducedMotion) {
      const viewportMid = window.innerHeight * 0.5;
      parallaxItems.forEach((img) => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const speed = Number(img.dataset.parallax || 0.06);
        const delta = (rect.top + rect.height * 0.5 - viewportMid) * speed;
        img.style.transform = `scale(1.06) translate3d(0, ${delta.toFixed(2)}px, 0)`;
      });
    }

    // Scroll-spy active section link
    let activeId = "";
    const triggerOffset = 140;
    navLinks.forEach((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section && section.getBoundingClientRect().top <= triggerOffset) {
        activeId = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  // Cart Operations
  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, qty: 1 });
    }

    saveCart();
    renderCart();
    showToast(`«${product.title}» به سبد خرید اضافه شد.`);
  }

  function updateCartQty(productId, delta) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = toPersianDigits(totalCount);

    let subtotal = 0;
    const itemsHtml = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return "";
        subtotal += product.price * item.qty;

        return `
          <div class="cart-item">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" />
            <div>
              <h4 class="cart-item-title">${escapeHtml(product.title)}</h4>
              <span class="cart-item-price">${formatToman(product.price)}</span>
              <div class="cart-item-controls">
                <div class="qty-box">
                  <button type="button" data-qty-id="${escapeHtml(product.id)}" data-delta="1" aria-label="افزایش تعداد">+</button>
                  <span>${toPersianDigits(item.qty)}</span>
                  <button type="button" data-qty-id="${escapeHtml(product.id)}" data-delta="-1" aria-label="کاهش تعداد">−</button>
                </div>
                <button type="button" class="remove-item-btn" data-remove-id="${escapeHtml(product.id)}">حذف</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    if (!itemsHtml) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          ${CART_EMPTY_ICON_SVG}
          <p>سبد خرید شما هنوز خالی است</p>
          <small>محصولات مورد نیاز پت خود را از فروشگاه انتخاب کنید.</small>
        </div>
      `;
    } else {
      cartItemsContainer.innerHTML = itemsHtml;
    }

    cartSubtotal.textContent = formatToman(subtotal);

    const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    shippingProgressBar.style.width = `${progressPct}%`;

    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      shippingProgressText.textContent = "ارسال سفارش شما رایگان محاسبه می‌شود.";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      shippingProgressText.textContent = `${formatToman(remaining)} تا ارسال رایگان باقی مانده است`;
    }
  }

  function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.hidden = true;
    if (bookingModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  // Booking Modal
  function openBookingModal() {
    bookingModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    bookingModal.hidden = true;
    if (!cartDrawer.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  // Filter Helpers
  function setActiveCategory(category) {
    activeFilter = category;
    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.filter === category;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });
    renderProducts();
  }

  // Event Listeners
  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScrollEffects();
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveCategory(tab.dataset.filter);
    });
  });

  categoryJumpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetCat = btn.dataset.categoryJump;
      setActiveCategory(targetCat);
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });
  });

  productSearch.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProducts();
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    productSearch.value = "";
    setActiveCategory("all");
  });

  productsGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-add-id]");
    if (!btn) return;
    addToCart(btn.dataset.addId);
  });

  cartItemsContainer.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-id]");
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
      return;
    }

    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeId);
    }
  });

  cartToggleBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("سبد خرید شما خالی است؛ ابتدا محصولی انتخاب کنید.");
      return;
    }
    cart = [];
    saveCart();
    renderCart();
    closeCart();
    showToast("سفارش شما با موفقیت ثبت شد. جزئیات ارسال پیامک خواهد شد.");
  });

  openBookingBtns.forEach((btn) => {
    btn.addEventListener("click", openBookingModal);
  });

  closeBookingBtn.addEventListener("click", closeBookingModal);
  bookingModal.addEventListener("click", (event) => {
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const ownerName = document.getElementById("ownerName").value.trim();
    const ownerPhone = document.getElementById("ownerPhone").value.trim();
    const petType = document.getElementById("petType").value;
    const serviceType = document.getElementById("serviceType").value;

    if (!ownerName || ownerPhone.length < 10) {
      showToast("لطفاً نام و شماره تماس معتبر وارد کنید.");
      return;
    }

    bookingForm.reset();
    closeBookingModal();
    showToast(`درخواست «${serviceType}» برای ${petType} (${ownerName}) با موفقیت ثبت شد.`);
  });

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = newsletterInput.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const isPhone = /^09\d{9}$/.test(value);

    if (!isEmail && !isPhone) {
      newsletterFeedback.textContent = "لطفاً یک ایمیل معتبر یا شماره موبایل ۱۱ رقمی (با 09) وارد کنید.";
      newsletterFeedback.className = "form-feedback error";
      return;
    }

    newsletterFeedback.textContent = "عضویت شما با موفقیت ثبت شد. کد تخفیف ۲۰٪ برایتان ارسال گردید.";
    newsletterFeedback.className = "form-feedback success";
    newsletterInput.value = "";
  });

  promoBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = btn.dataset.code;
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        // Fallback ignored if clipboard permission unavailable
      }
      showToast(`کد تخفیف ${code} در کلیپ‌بورد کپی شد.`);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCart();
      closeBookingModal();
    }
  });

  // Initial Render
  renderProducts();
  renderCart();
  observeRevealElements(document.querySelectorAll("[data-reveal]"));
  initCounters();
  updateScrollEffects();
})();
