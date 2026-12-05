/* =========================================================
   STREET VAULT — graffiti supply
   Catalog, filters, wishlist, search, cart, product modal.
   ========================================================= */
(() => {
  "use strict";

  const MANAGER = "Turman4ik";
  const CHANNEL = "valt_street";
  const CART_KEY = "street-vault-cart";
  const WISH_KEY = "street-vault-wish";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const money = (n) => `₴${Number(n).toLocaleString("uk-UA")}`;
  const tgLink = (text) => `https://t.me/${MANAGER}?text=${encodeURIComponent(text)}`;

  const PRODUCTS = [
    {
      id: "molotov-pump",
      brand: "Molotov",
      name: "Pump Marker 15 мм",
      category: "Маркери",
      size: "15 мм",
      color: "Чорний корпус",
      material: "Німеччина · помповий механізм",
      condition: "Новий",
      stock: "В наявності",
      price: 250,
      badge: "ХІТ",
      isNew: false,
      desc: "Помповий маркер Molotov з пером 15 мм, зроблений у Німеччині. Щільний корпус, рівна подача фарби та контрольована лінія — для тегів, контурів і впевнених заливок.",
      images: ["assets/img/molotov-1.jpg"],
      tags: ["молотов", "маркер", "помповий", "15 мм", "німеччина"],
    },
    {
      id: "molotov-refill",
      brand: "Molotov",
      name: "Заправлений маркер 15 мм",
      category: "Маркери",
      size: "15 мм",
      color: "Рожева фарба",
      material: "Graffiti paint · уже заправлений",
      condition: "Новий",
      stock: "В наявності",
      price: 300,
      badge: "NEW",
      isNew: true,
      desc: "Molotov 15 мм, уже заправлений рожевою фарбою. Дістаєш з упаковки — і одразу до стіни. Один із тих маркерів, які не хочеться віддавати.",
      images: ["assets/img/album-2.jpg"],
      tags: ["молотов", "маркер", "заправлений", "рожевий", "потік"],
    },
    {
      id: "flow-refill",
      brand: "Flow",
      name: "Refill для маркерів",
      category: "Заправки",
      size: "Універсальний",
      color: "Колір — уточнюйте",
      material: "Підходить для помп і сквізерів",
      condition: "Новий",
      stock: "В наявності",
      price: 300,
      badge: "",
      isNew: false,
      desc: "Заправка Flow для помпових маркерів і сквізерів. Соковитий потік і чіткий колір — саме те, що потрібно, коли маркер уже в руці, а фарба закінчилась.",
      images: ["assets/img/flow-refill-1.jpg"],
      tags: ["флоу", "flow", "заправка", "refill", "фарба", "потік"],
    },
    {
      id: "dripper-5",
      brand: "Dripper",
      name: "Squeezer 5 мм",
      category: "Сквізери",
      size: "5 мм",
      color: "Колір — уточнюйте",
      material: "М'яке перо · для гладких поверхонь",
      condition: "Новий",
      stock: "В наявності",
      price: 180,
      oldPrice: 200,
      badge: "АКЦІЯ",
      isNew: true,
      desc: "Сквізер Dripper 5 мм з дуже м'яким пером. Комфортно писати по гладеньких поверхнях, а підтьоки під час малювання додають характеру. Зараз — за акційною ціною.",
      images: ["assets/img/dripper-1.jpg"],
      tags: ["дріпер", "dripper", "сквізер", "5 мм", "акція", "підтьоки"],
    },
    {
      id: "grog-25",
      brand: "Grog",
      name: "Squeezer 25 мм",
      category: "Сквізери",
      size: "25 мм",
      color: "Чорний",
      material: "Сквізер · м'який потік",
      condition: "Новий",
      stock: "В наявності",
      price: 380,
      badge: "NEW",
      isNew: true,
      desc: "Сквізер Grog 25 мм. Чорний колір в наявності, оранжевий — уже продано. М'який потік і широке перо для заливок, великих літер та експресивних скетчів.",
      images: ["assets/img/grog-1.jpg", "assets/img/drop-46.jpg"],
      tags: ["грог", "grog", "сквізер", "25 мм", "чорний", "заливка"],
    },
    {
      id: "sticker-pack",
      brand: "Street Vault",
      name: "Sticker Pack",
      category: "Стікери",
      size: "Набір",
      color: "Асорті",
      material: "Вінілові стікери",
      condition: "Новий",
      stock: "Продано",
      price: 60,
      badge: "SOLD OUT",
      isNew: false,
      soldOut: true,
      desc: "Набір стікерів STREET VAULT: теги, літери та графіка для скейта, ноутбука, полотна або стіни. Цю партію вже розібрали — напишіть менеджеру, щоб дізнатися про наступну.",
      images: ["assets/img/sticker-pack.svg"],
      tags: ["стікери", "sticker", "наклейки", "street vault", "асорті"],
    },
  ];

  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  function productUrl(id) {
    try {
      const url = new URL(window.location.href);
      if (id) url.searchParams.set("p", id);
      else url.searchParams.delete("p");
      return url.pathname + url.search + url.hash;
    } catch {
      return null;
    }
  }

  function setProductParam(id) {
    const next = productUrl(id);
    if (!next) return;
    try { history.replaceState(null, "", next); } catch {}
  }

  /* ---------- Elements ---------- */
  const grid = $("#productGrid");
  const newGrid = $("#newGrid");
  const filters = $("#filters");
  const catalogCount = $("#catalogCount");
  const header = $("#header");

  const cartBtn = $("#cartBtn");
  const cartCount = $("#cartCount");
  const cartDrawer = $("#cartDrawer");
  const cartBody = $("#cartBody");
  const cartFoot = $("#cartFoot");
  const cartTotal = $("#cartTotal");
  const cartTitleCount = $("#cartTitleCount");
  const cartBackdrop = $("#cartBackdrop");

  const modal = $("#productModal");
  const pmImage = $("#pmImage");
  const pmThumbs = $("#pmThumbs");
  const pmTags = $("#pmTags");
  const pmTitle = $("#pmTitle");
  const pmPrice = $("#pmPrice");
  const pmDesc = $("#pmDesc");
  const pmSpecs = $("#pmSpecs");
  const pmAdd = $("#pmAdd");
  const pmOrder = $("#pmOrder");
  const pmPrev = $("#pmPrev");
  const pmNext = $("#pmNext");
  const pmDots = $("#pmDots");
  const pmGalleryMain = $(".pmodal__main");

  const searchOverlay = $("#searchOverlay");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");

  const mobileMenu = $("#mobileMenu");
  const menuBackdrop = $("#menuBackdrop");
  const burger = $("#burger");

  const toast = $("#toast");
  const dockCount = $("#dockCount");
  const dockCartBtn = $("#dockCart");

  let activeFilter = "all";
  let currentProduct = null;
  let galleryIndex = 0;
  let cart = loadCart();
  let wish = loadWish();

  /* ---------- Storage ---------- */
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      return Object.fromEntries(
        Object.entries(raw).filter(([id, qty]) => {
          const p = byId(id);
          return p && !p.soldOut && Number(qty) > 0;
        })
      );
    } catch {
      return {};
    }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }
  function loadWish() {
    try {
      const raw = JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
      return new Set(raw.filter((id) => byId(id)));
    } catch {
      return new Set();
    }
  }
  function saveWish() {
    try { localStorage.setItem(WISH_KEY, JSON.stringify([...wish])); } catch {}
  }

  /* ---------- Helpers ---------- */
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  const isAnyOpen = () =>
    !modal.hidden ||
    cartDrawer.classList.contains("is-open") ||
    mobileMenu.classList.contains("is-open") ||
    !searchOverlay.hidden;

  function updateScrollLock() {
    document.body.style.overflow = isAnyOpen() ? "hidden" : "";
  }

  function showBackdrop(el) {
    if (!el) return;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-visible"));
  }
  function hideBackdrop(el) {
    if (!el) return;
    el.classList.remove("is-visible");
    setTimeout(() => {
      if (!el.classList.contains("is-visible")) el.hidden = true;
    }, 320);
  }

  function positionsLabel(n) {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return `${n} позиція`;
    if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return `${n} позиції`;
    return `${n} позицій`;
  }

  function badgeClass(badge) {
    if (badge === "NEW" || badge === "АКЦІЯ") return "badge--pink";
    if (badge === "SOLD OUT") return "badge--sold";
    return "";
  }

  function priceMarkup(p) {
    const old = p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : "";
    return `${money(p.price)}${old}`;
  }

  /* ---------- Cards ---------- */
  function heartIcon(on) {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20s-7-4.6-7-9.5A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 3.5C19 15.4 12 20 12 20z"/></svg>`;
  }

  function cardMarkup(p) {
    const on = wish.has(p.id);
    const secondary = p.images[1]
      ? `<img class="card__img card__img--secondary" src="${p.images[1]}" alt="" loading="lazy" />`
      : "";
    const statusBadge = p.badge
      ? `<span class="badge ${badgeClass(p.badge)}">${p.badge}</span>`
      : "";
    const soldStamp = p.soldOut ? `<span class="card__sold" aria-hidden="true">Sold out</span>` : "";
    const quickLabel = p.soldOut ? "Продано" : "Швидкий перегляд";
    return `
      <article class="card ${p.soldOut ? "is-sold" : ""}" data-id="${p.id}">
        <div class="card__media">
          <a class="card__link" href="#catalog" data-open="${p.id}" aria-label="Відкрити ${p.brand} ${p.name}">
            <img class="card__img card__img--primary" src="${p.images[0]}" alt="${p.brand} — ${p.name}" loading="lazy" />
            ${secondary}
          </a>
          <div class="card__badges">
            <span class="badge badge--light">${p.category}</span>
            ${statusBadge}
          </div>
          ${soldStamp}
          <button class="card__wish ${on ? "is-on" : ""}" type="button" data-wish="${p.id}" aria-label="Додати ${p.brand} ${p.name} в обране" aria-pressed="${on}">
            ${heartIcon(on)}
          </button>
          <a class="card__quick" href="#catalog" data-open="${p.id}">${quickLabel}</a>
        </div>
        <div class="card__body">
          <div class="card__row">
            <span class="card__brand">${p.brand}</span>
            <span class="card__size">${p.size}</span>
          </div>
          <h3 class="card__title"><a href="#catalog" data-open="${p.id}">${p.name}</a></h3>
          <div class="card__price">${priceMarkup(p)}</div>
        </div>
      </article>`;
  }

  function syncFilterCounts() {
    $$("[data-filter]", filters).forEach((chip) => {
      const filter = chip.dataset.filter;
      const count =
        filter === "all"
          ? PRODUCTS.length
          : PRODUCTS.filter((p) => p.category === filter).length;
      const countEl = chip.querySelector("span");
      if (countEl) countEl.textContent = count;
    });
  }

  function renderProducts() {
    const list =
      activeFilter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeFilter);
    grid.innerHTML = list.map(cardMarkup).join("");
    catalogCount.textContent = positionsLabel(list.length);
  }

  function renderNew() {
    if (!newGrid) return;
    newGrid.innerHTML = PRODUCTS.filter((p) => p.isNew).map(cardMarkup).join("");
  }

  function applyFilter(filter) {
    activeFilter = filter;
    $$(".chip", filters).forEach((c) =>
      c.classList.toggle("is-active", c.dataset.filter === filter)
    );
    renderProducts();
  }

  /* ---------- Filters & category links ---------- */
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    applyFilter(btn.dataset.filter);
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-filter-link]");
    if (!link) return;
    e.preventDefault();
    const filter = link.dataset.filterLink;
    if (filter) applyFilter(filter);
    closeMenu(true);
    closeSearch(true);
    closeCart(true);
    $("#catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Wishlist ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wish]");
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.wish;
    const p = byId(id);
    if (!p) return;
    if (wish.has(id)) {
      wish.delete(id);
      showToast("Видалено з обраного");
    } else {
      wish.add(id);
      showToast(`${p.brand} ${p.name} — в обраному`);
    }
    saveWish();
    $$(`[data-wish="${id}"]`).forEach((el) => {
      const on = wish.has(id);
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-pressed", String(on));
      el.innerHTML = heartIcon(on);
    });
  });

  /* ---------- Open product ---------- */
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (!open) return;
    e.preventDefault();
    closeSearch(true);
    closeCart(true);
    closeMenu(true);
    openModal(open.dataset.open);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = e.target.closest("[data-open]");
    if (!el || el.tagName === "A") return;
    e.preventDefault();
    openModal(el.dataset.open);
  });

  /* ---------- Product modal ---------- */
  function openModal(id) {
    const p = byId(id);
    if (!p) return;
    currentProduct = p;
    galleryIndex = 0;
    setProductParam(id);

    const status = p.soldOut
      ? `<span class="badge badge--sold">Sold out</span>`
      : `<span class="badge">В наявності</span>`;
    const extra = p.badge && p.badge !== "SOLD OUT"
      ? `<span class="badge ${badgeClass(p.badge)}">${p.badge}</span>`
      : "";

    pmTags.innerHTML = `
      <span class="badge badge--light">${p.category}</span>
      ${status}
      ${extra}`;
    pmTitle.textContent = `${p.brand} — ${p.name}`;
    pmPrice.innerHTML = priceMarkup(p);
    pmDesc.textContent = p.desc;
    pmSpecs.innerHTML = [
      ["Категорія", p.category],
      ["Формат", p.size],
      ["Колір", p.color],
      ["Деталі", p.material],
      ["Стан", p.condition],
      ["Наявність", p.stock],
    ]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");

    const multi = p.images.length > 1;
    pmThumbs.hidden = !multi;
    pmPrev.hidden = !multi;
    pmNext.hidden = !multi;
    pmThumbs.innerHTML = p.images
      .map(
        (src, i) => `
        <button type="button" data-thumb="${i}" class="${i === 0 ? "is-active" : ""}" aria-label="Фото ${i + 1}">
          <img src="${src}" alt="" loading="lazy" />
        </button>`
      )
      .join("");

    pmDots.innerHTML = multi
      ? p.images
          .map(
            (_, i) =>
              `<button type="button" data-dot="${i}" class="${i === 0 ? "is-active" : ""}" aria-label="Фото ${i + 1}"></button>`
          )
          .join("")
      : "";

    setGallery(0);

    const orderText = p.soldOut
      ? `Привіт! Цікавить ${p.brand} — ${p.name}. Чи буде нова поставка?`
      : `Привіт! Цікавить ${p.brand} — ${p.name} за ${money(p.price)}. Чи є в наявності та чи можете надіслати додаткові фото?`;
    pmOrder.href = tgLink(orderText);
    pmOrder.textContent = p.soldOut ? "Запитати про нову поставку" : "Замовити в Telegram";

    pmAdd.disabled = Boolean(p.soldOut);
    pmAdd.textContent = p.soldOut ? "Продано" : "Додати в кошик";
    pmAdd.onclick = p.soldOut
      ? null
      : () => {
          addToCart(p.id);
          closeModal();
        };

    modal.hidden = false;
    modal.querySelector(".pmodal__dialog").scrollTop = 0;
    updateScrollLock();
    pmTitle.setAttribute("tabindex", "-1");
    setTimeout(() => pmTitle.focus({ preventScroll: true }), 40);
  }

  function setGallery(index) {
    if (!currentProduct) return;
    const images = currentProduct.images;
    galleryIndex = (index + images.length) % images.length;
    pmImage.src = images[galleryIndex];
    pmImage.alt = `${currentProduct.brand} — ${currentProduct.name}, фото ${galleryIndex + 1}`;
    $$("[data-thumb]", pmThumbs).forEach((b, i) =>
      b.classList.toggle("is-active", i === galleryIndex)
    );
    $$("[data-dot]", pmDots).forEach((b, i) =>
      b.classList.toggle("is-active", i === galleryIndex)
    );
  }

  pmThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-thumb]");
    if (!btn) return;
    setGallery(Number(btn.dataset.thumb));
  });
  pmDots.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-dot]");
    if (!btn) return;
    setGallery(Number(btn.dataset.dot));
  });
  pmPrev.addEventListener("click", () => setGallery(galleryIndex - 1));
  pmNext.addEventListener("click", () => setGallery(galleryIndex + 1));

  let touchStartX = null;
  let touchStartY = null;
  pmGalleryMain.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  pmGalleryMain.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null || !currentProduct || currentProduct.images.length < 2) {
        touchStartX = null;
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        setGallery(galleryIndex + (dx < 0 ? 1 : -1));
      }
    },
    { passive: true }
  );

  function closeModal() {
    modal.hidden = true;
    currentProduct = null;
    setProductParam(null);
    updateScrollLock();
  }
  $$("[data-pclose]", modal).forEach((el) => el.addEventListener("click", closeModal));

  /* ---------- Cart ---------- */
  function cartItems() {
    return Object.entries(cart)
      .map(([id, qty]) => ({ product: byId(id), qty: Number(qty) }))
      .filter((x) => x.product && !x.product.soldOut);
  }
  const cartQty = () => cartItems().reduce((s, x) => s + x.qty, 0);
  const cartSum = () => cartItems().reduce((s, x) => s + x.product.price * x.qty, 0);

  function addToCart(id, qty = 1) {
    const p = byId(id);
    if (!p) return;
    if (p.soldOut) {
      showToast("Ця позиція продана — запитайте про нову поставку");
      return;
    }
    cart[id] = Math.min((cart[id] || 0) + qty, 9);
    saveCart();
    renderCart();
    showToast(`${p.brand} ${p.name} — додано в кошик`);
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    const next = cart[id] + delta;
    if (next <= 0) delete cart[id];
    else cart[id] = Math.min(next, 9);
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    delete cart[id];
    saveCart();
    renderCart();
  }

  function renderCart() {
    const items = cartItems();
    const count = cartQty();
    cartCount.textContent = count;
    cartBtn.setAttribute("aria-label", `Кошик ${count}`);
    if (dockCount) dockCount.textContent = count;
    if (dockCartBtn) dockCartBtn.setAttribute("aria-label", `Кошик ${count}`);
    cartTitleCount.textContent = `(${count})`;
    cartTotal.textContent = money(cartSum());
    cartFoot.hidden = items.length === 0;

    if (!items.length) {
      cartBody.innerHTML = `
        <div class="cart__empty">
          <strong>Порожньо</strong>
          <p>Додай маркер, сквізер або заправку — і ми допоможемо з замовленням.</p>
          <button class="btn btn--line" type="button" data-cart-close>До каталогу</button>
        </div>`;
      return;
    }

    cartBody.innerHTML = items
      .map(
        ({ product: p, qty }) => `
        <div class="cart-item">
          <a class="cart-item__img" href="#catalog" data-open="${p.id}" aria-label="Відкрити ${p.brand} ${p.name}">
            <img src="${p.images[0]}" alt="${p.brand} ${p.name}" loading="lazy" />
          </a>
          <div class="cart-item__info">
            <span class="cart-item__brand">${p.brand}</span>
            <a class="cart-item__name" href="#catalog" data-open="${p.id}">${p.name}</a>
            <span class="cart-item__meta">${p.size} · ${p.category}</span>
            <span class="cart-item__price">${money(p.price * qty)}</span>
          </div>
          <div class="cart-item__side">
            <div class="qty">
              <button type="button" data-minus="${p.id}" aria-label="Зменшити кількість">−</button>
              <span>${qty}</span>
              <button type="button" data-plus="${p.id}" aria-label="Збільшити кількість">+</button>
            </div>
            <button class="cart-item__remove" type="button" data-remove="${p.id}">Видалити</button>
          </div>
        </div>`
      )
      .join("");
  }

  cartBody.addEventListener("click", (e) => {
    const minus = e.target.closest("[data-minus]");
    const plus = e.target.closest("[data-plus]");
    const remove = e.target.closest("[data-remove]");
    if (minus) changeQty(minus.dataset.minus, -1);
    if (plus) changeQty(plus.dataset.plus, 1);
    if (remove) removeFromCart(remove.dataset.remove);
    if (e.target.closest("[data-cart-close]")) {
      closeCart();
      $("#catalog").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  function openCart() {
    cartDrawer.inert = false;
    cartDrawer.classList.add("is-open");
    showBackdrop(cartBackdrop);
    updateScrollLock();
    $("#cartClose").focus({ preventScroll: true });
  }

  function closeCart(instant = false) {
    cartDrawer.classList.remove("is-open");
    cartDrawer.inert = true;
    hideBackdrop(cartBackdrop);
    if (instant) cartBackdrop.hidden = true;
    updateScrollLock();
  }

  cartBtn.addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", () => closeCart());
  cartBackdrop.addEventListener("click", () => closeCart());
  if (dockCartBtn) dockCartBtn.addEventListener("click", openCart);

  $("#checkoutBtn").addEventListener("click", () => {
    const items = cartItems();
    if (!items.length) {
      showToast("Спочатку додайте товар у кошик");
      return;
    }
    const lines = items.map(
      ({ product: p, qty }) => `• ${p.brand} — ${p.name} × ${qty} — ${money(p.price * qty)}`
    );
    const text = [
      "Привіт! Хочу замовити з сайту STREET VAULT:",
      "",
      ...lines,
      "",
      `Разом: ${money(cartSum())}`,
      "",
      "Підкажіть, будь ласка, щодо наявності, оплати та доставки Новою поштою.",
    ].join("\n");
    window.open(tgLink(text), "_blank", "noopener");
    showToast("Відкриваємо Telegram");
  });

  /* ---------- Search ---------- */
  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    let list;
    if (!q) {
      list = PRODUCTS.slice(0, 4);
    } else {
      list = PRODUCTS.filter((p) =>
        `${p.brand} ${p.name} ${p.category} ${p.desc} ${p.tags.join(" ")}`
          .toLowerCase()
          .includes(q)
      );
    }

    if (!list.length) {
      searchResults.innerHTML = `<p class="search__empty">Нічого не знайдено. Спробуйте «молотов», «сквізер», «заправка» або «стікери».</p>`;
      return;
    }

    searchResults.innerHTML = list
      .map(
        (p) => `
        <button class="search-card" type="button" data-open="${p.id}">
          <span class="search-card__media"><img src="${p.images[0]}" alt="" loading="lazy" /></span>
          <span class="search-card__brand">${p.brand}</span>
          <span class="search-card__name">${p.name}</span>
          <span class="search-card__price ${p.soldOut ? "search-card__sold" : ""}">${p.soldOut ? "Продано" : money(p.price)}</span>
        </button>`
      )
      .join("");
  }

  function openSearch() {
    searchOverlay.hidden = false;
    searchInput.value = "";
    renderSearch("");
    updateScrollLock();
    setTimeout(() => searchInput.focus({ preventScroll: true }), 60);
  }

  function closeSearch(instant = false) {
    if (searchOverlay.hidden) return;
    searchOverlay.hidden = true;
    if (instant) return;
    updateScrollLock();
  }

  $("#searchBtn").addEventListener("click", openSearch);
  $("#searchClose").addEventListener("click", () => closeSearch());
  $$("[data-search-close]").forEach((el) => el.addEventListener("click", () => closeSearch()));
  const dockSearchBtn = $("#dockSearch");
  if (dockSearchBtn) dockSearchBtn.addEventListener("click", openSearch);
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    renderSearch(searchInput.value);
  });
  $("#searchChips").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-search-chip]");
    if (!chip) return;
    searchInput.value = chip.dataset.searchChip;
    renderSearch(chip.dataset.searchChip);
    searchInput.focus();
  });

  /* ---------- Mobile menu ---------- */
  function openMenu() {
    mobileMenu.inert = false;
    mobileMenu.classList.add("is-open");
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    showBackdrop(menuBackdrop);
    updateScrollLock();
  }
  function closeMenu(instant = false) {
    mobileMenu.classList.remove("is-open");
    mobileMenu.inert = true;
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    hideBackdrop(menuBackdrop);
    if (instant) menuBackdrop.hidden = true;
    updateScrollLock();
  }
  burger.addEventListener("click", () => {
    if (mobileMenu.classList.contains("is-open")) closeMenu();
    else openMenu();
  });
  $("#menuClose").addEventListener("click", () => closeMenu());
  menuBackdrop.addEventListener("click", () => closeMenu());
  $$("#mobileMenu a").forEach((a) => {
    if (!a.hasAttribute("data-filter-link")) {
      a.addEventListener("click", () => closeMenu());
    }
  });

  /* ---------- Header / misc ---------- */
  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-stuck", window.scrollY > 4),
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!searchOverlay.hidden) return closeSearch();
      if (!modal.hidden) return closeModal();
      if (cartDrawer.classList.contains("is-open")) return closeCart();
      if (mobileMenu.classList.contains("is-open")) return closeMenu();
    }
    if (!modal.hidden && currentProduct) {
      if (e.key === "ArrowLeft") setGallery(galleryIndex - 1);
      if (e.key === "ArrowRight") setGallery(galleryIndex + 1);
    }
  });

  const newsForm = $("#newsForm");
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#newsEmail");
    if (!input.value || !input.checkValidity()) {
      showToast("Введіть коректний email");
      input.focus();
      return;
    }
    try {
      localStorage.setItem("street-vault-drop-list", input.value.trim());
    } catch {}
    showToast("Дякуємо! Ти в дроп-листі");
    newsForm.reset();
  });

  /* ---------- Init ---------- */
  syncFilterCounts();
  renderProducts();
  renderNew();
  renderCart();
  $("#year").textContent = new Date().getFullYear();

  try {
    const initialId = new URLSearchParams(window.location.search).get("p");
    if (initialId && byId(initialId)) openModal(initialId);
    else if (initialId) setProductParam(null);
  } catch {}

  // Small helper for Telegram links that might be referenced later.
  window.STREET_VAULT = { MANAGER, CHANNEL };
})();
