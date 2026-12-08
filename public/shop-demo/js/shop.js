/* Adwoa Beads — shop behaviour.
   Catalogue, prices, and the WhatsApp number live in products.js. */

(function () {
  const data = window.ADWOA;
  if (!data) return;

  const { WHATSAPP_NUMBER, COLLECTIONS, PRODUCTS, DELIVERY } = data;
  const STORAGE_KEY = "adwoa-beads-demo-cart";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const els = {
    mast: document.getElementById("mast"),
    menuBtn: document.getElementById("menu-btn"),
    menu: document.getElementById("menu"),
    bagBtn: document.getElementById("bag-btn"),
    bagCount: document.getElementById("bag-count"),
    cart: document.getElementById("cart"),
    cartBody: document.getElementById("cart-body"),
    cartCount: document.getElementById("cart-count"),
    cartClose: document.getElementById("cart-close"),
    product: document.getElementById("product"),
    productSheet: document.getElementById("product-sheet"),
    strip: document.getElementById("collection-strip"),
    filters: document.getElementById("filters"),
    grid: document.getElementById("grid"),
    count: document.getElementById("edit-count"),
    sort: document.getElementById("sort"),
    status: document.getElementById("status"),
    contactWa: document.getElementById("contact-wa"),
    main: document.getElementById("content"),
    footer: document.getElementById("colophon"),
  };

  const state = loadState();
  let lastFocus = null;
  let modalQty = 1;

  function collectionName(id) {
    const found = COLLECTIONS.find((item) => item.id === id);
    return found ? found.name : "";
  }

  function money(amount) {
    return "GH₵ " + amount;
  }

  function clampQty(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 1;
    return Math.min(8, Math.max(1, Math.round(n)));
  }

  function findProduct(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function hydrate(line) {
    const product = findProduct(line && line.id);
    if (!product) return null;
    const colour = product.colours.find((item) => item.id === line.colourId) || product.colours[0];
    const size = product.sizes.find((item) => item.id === line.sizeId) || product.sizes[0];
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      alt: product.alt,
      colourId: colour.id,
      colourName: colour.name,
      sizeId: size.id,
      sizeName: size.name,
      qty: clampQty(line.qty),
    };
  }

  function loadState() {
    const fresh = { lines: [], delivery: "accra", collection: "all", sort: "featured" };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fresh;
      const saved = JSON.parse(raw);
      const delivery = DELIVERY.some((item) => item.id === saved.delivery) ? saved.delivery : "accra";
      const lines = Array.isArray(saved.lines) ? saved.lines.map(hydrate).filter(Boolean) : [];
      return { lines, delivery, collection: "all", sort: "featured" };
    } catch {
      return fresh;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          delivery: state.delivery,
          lines: state.lines.map((line) => ({
            id: line.id,
            colourId: line.colourId,
            sizeId: line.sizeId,
            qty: line.qty,
          })),
        }),
      );
    } catch {
      /* Private mode can block storage. The bag still works for this visit. */
    }
  }

  function pieceCount() {
    return state.lines.reduce((sum, line) => sum + line.qty, 0);
  }

  function subtotal() {
    return state.lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  }

  function deliveryOption() {
    return DELIVERY.find((item) => item.id === state.delivery) || DELIVERY[0];
  }

  function total() {
    return subtotal() + deliveryOption().price;
  }

  function say(message) {
    els.status.textContent = "";
    window.setTimeout(() => {
      els.status.textContent = message;
    }, 30);
  }

  function waHref(text) {
    // WHATSAPP_NUMBER is defined in products.js. Digits only, no plus sign.
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function orderText() {
    const option = deliveryOption();
    const fee = option.price === 0 ? "Free" : money(option.price);
    const items = state.lines
      .map((line, index) => {
        return (
          index +
          1 +
          ". " +
          line.name +
          "\n   " +
          line.colourName +
          " · " +
          line.sizeName +
          " × " +
          line.qty +
          "\n   " +
          money(line.price * line.qty)
        );
      })
      .join("\n\n");

    return (
      "Hello Adwoa Beads, I would like to order:\n\n" +
      items +
      "\n\nSubtotal: " +
      money(subtotal()) +
      "\nDelivery: " +
      option.name +
      " (" +
      fee +
      ")\nTotal: " +
      money(total()) +
      "\n\nMy name:\nWhere to send it:"
    );
  }

  function visibleProducts() {
    let list = PRODUCTS.slice();
    if (state.collection !== "all") {
      list = list.filter((item) => item.collection === state.collection);
    }
    if (state.sort === "price-asc") {
      list.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    } else if (state.sort === "price-desc") {
      list.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    }
    return list;
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStrip() {
    els.strip.innerHTML = COLLECTIONS.map((item) => {
      const count = PRODUCTS.filter((product) => product.collection === item.id).length;
      const label = count === 1 ? "1 piece" : count + " pieces";
      return (
        '<button type="button" class="strip-card" data-collection="' +
        esc(item.id) +
        '">' +
        '<img src="' +
        esc(item.image) +
        '" alt="' +
        esc(item.alt) +
        '" width="820" height="1025" loading="lazy">' +
        "<span><strong>" +
        esc(item.name) +
        "</strong><small>" +
        label +
        "</small></span>" +
        "</button>"
      );
    }).join("");
  }

  function renderFilters() {
    const options = [{ id: "all", name: "All" }].concat(COLLECTIONS);
    els.filters.innerHTML = options
      .map((item) => {
        const pressed = state.collection === item.id ? "true" : "false";
        return (
          '<button type="button" class="filter" data-collection="' +
          esc(item.id) +
          '" aria-pressed="' +
          pressed +
          '">' +
          esc(item.name) +
          "</button>"
        );
      })
      .join("");
  }

  function renderGrid() {
    const list = visibleProducts();
    const noun = list.length === 1 ? "piece" : "pieces";
    els.count.textContent = list.length + " " + noun;
    if (!list.length) {
      els.grid.innerHTML = '<p class="empty-note">Nothing in this collection.</p>';
      return;
    }
    els.grid.innerHTML = list
      .map((product) => {
        const badge = product.badge
          ? '<span class="badge">' + esc(product.badge) + "</span>"
          : "";
        return (
          '<article class="piece">' +
          '<a class="piece-link" href="#' +
          esc(product.id) +
          '" data-product="' +
          esc(product.id) +
          '">' +
          '<span class="piece-frame">' +
          '<img src="' +
          esc(product.image) +
          '" alt="" width="820" height="1025" loading="lazy">' +
          badge +
          "</span>" +
          "<span class=\"piece-copy\">" +
          "<h3>" +
          esc(product.name) +
          "</h3>" +
          '<span class="piece-col">' +
          esc(collectionName(product.collection)) +
          "</span>" +
          '<span class="piece-price">' +
          esc(money(product.price)) +
          "</span>" +
          "</span>" +
          "</a>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCart(focusSelector) {
    const count = pieceCount();
    els.bagCount.textContent = String(count);
    els.bagBtn.setAttribute("aria-label", count === 1 ? "Open bag, 1 piece" : "Open bag, " + count + " pieces");
    els.bagCount.classList.toggle("is-zero", count === 0);
    els.cartCount.textContent = count ? "· " + count : "";

    if (!state.lines.length) {
      els.cartBody.innerHTML =
        '<p class="empty-bag">Your bag is empty.</p>' +
        '<button type="button" class="btn btn-ghost" data-act="browse">Browse the edit</button>';
      return;
    }

    const lines = state.lines
      .map((line, index) => {
        return (
          '<article class="line">' +
          '<img src="' +
          esc(line.image) +
          '" alt="" width="72" height="90">' +
          "<div>" +
          "<h3>" +
          esc(line.name) +
          "</h3>" +
          "<p>" +
          esc(line.colourName) +
          " · " +
          esc(line.sizeName) +
          "</p>" +
          '<div class="line-row">' +
          '<div class="stepper">' +
          '<button type="button" data-act="dec" data-i="' +
          index +
          '" aria-label="Decrease quantity of ' +
          esc(line.name) +
          '">−</button>' +
          "<span>" +
          line.qty +
          "</span>" +
          '<button type="button" data-act="inc" data-i="' +
          index +
          '" aria-label="Increase quantity of ' +
          esc(line.name) +
          '">+</button>' +
          "</div>" +
          "<strong>" +
          esc(money(line.price * line.qty)) +
          "</strong>" +
          "</div>" +
          '<button type="button" class="textish" data-act="remove" data-i="' +
          index +
          '">Remove</button>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const delivery = DELIVERY.map((option) => {
      const fee = option.price === 0 ? "Free" : money(option.price);
      const checked = option.id === state.delivery ? " checked" : "";
      return (
        "<label>" +
        '<input type="radio" name="delivery" value="' +
        esc(option.id) +
        '"' +
        checked +
        ">" +
        "<span><strong>" +
        esc(option.name) +
        "</strong><small>" +
        esc(option.detail) +
        "</small></span>" +
        "<b>" +
        esc(fee) +
        "</b>" +
        "</label>"
      );
    }).join("");

    const option = deliveryOption();
    const feeLabel = option.price === 0 ? "Free" : money(option.price);

    els.cartBody.innerHTML =
      lines +
      '<fieldset class="ship"><legend>Delivery</legend>' +
      delivery +
      "</fieldset>" +
      '<dl class="totals">' +
      "<div><dt>Subtotal</dt><dd>" +
      esc(money(subtotal())) +
      "</dd></div>" +
      "<div><dt>Delivery</dt><dd>" +
      esc(feeLabel) +
      "</dd></div>" +
      '<div class="grand"><dt>Total</dt><dd>' +
      esc(money(total())) +
      "</dd></div>" +
      "</dl>" +
      '<div class="pay">' +
      "<p>Mobile Money (MTN, Telecel, AirtelTigo)</p>" +
      "<p>Card via Paystack</p>" +
      '<p class="soon">Coming soon. This demo does not take payment.</p>' +
      "</div>" +
      '<a class="btn btn-block" id="checkout" target="_blank" rel="noopener noreferrer" href="' +
      esc(waHref(orderText())) +
      '">Checkout via WhatsApp</a>';

    if (focusSelector) {
      const next = els.cartBody.querySelector(focusSelector);
      if (next) next.focus();
      else if (!els.cart.hidden) els.cartClose.focus();
    }
  }

  function chips(name, items, selected) {
    return items
      .map((item) => {
        const checked = item.id === selected ? " checked" : "";
        return (
          '<label class="chip"><input type="radio" name="' +
          name +
          '" value="' +
          esc(item.id) +
          '"' +
          checked +
          "><span>" +
          esc(item.name) +
          "</span></label>"
        );
      })
      .join("");
  }

  function selectedIn(sheet, name, fallback) {
    const input = sheet.querySelector('input[name="' + name + '"]:checked');
    return input ? input.value : fallback;
  }

  function openProduct(id) {
    const product = findProduct(id);
    if (!product) return;
    closeMenu();
    if (els.cart.hidden && els.product.hidden) lastFocus = document.activeElement;
    if (!els.cart.hidden) {
      els.cart.hidden = true;
      els.bagBtn.setAttribute("aria-expanded", "false");
    }
    modalQty = 1;
    const colour = product.colours[0].id;
    const size = product.sizes[0].id;
    els.productSheet.dataset.productId = product.id;
    els.productSheet.innerHTML =
      '<button type="button" class="sheet-close" data-close="product">Close</button>' +
      '<figure class="sheet-photo"><img src="' +
      esc(product.image) +
      '" alt="' +
      esc(product.alt) +
      '" width="820" height="1025"></figure>' +
      '<div class="sheet-copy">' +
      (product.badge ? '<p class="badge badge-inline">' + esc(product.badge) + "</p>" : "") +
      "<p class=\"kicker\">" +
      esc(collectionName(product.collection)) +
      "</p>" +
      '<h2 id="product-title">' +
      esc(product.name) +
      "</h2>" +
      '<p class="sheet-price">' +
      esc(money(product.price)) +
      "</p>" +
      "<p>" +
      esc(product.summary) +
      "</p>" +
      '<fieldset><legend>Colour</legend><div class="chips">' +
      chips("colour", product.colours, colour) +
      "</div></fieldset>" +
      '<fieldset><legend>Size</legend><div class="chips">' +
      chips("size", product.sizes, size) +
      "</div></fieldset>" +
      '<div class="add-row">' +
      '<div class="stepper" aria-label="Quantity">' +
      '<button type="button" data-modal-qty="-1" aria-label="Decrease quantity">−</button>' +
      '<span id="modal-qty">1</span>' +
      '<button type="button" data-modal-qty="1" aria-label="Increase quantity">+</button>' +
      "</div>" +
      '<button type="button" class="btn" id="add-btn">Add to bag</button>' +
      "</div>" +
      '<p class="fine">Strung in Accra. The WhatsApp note includes the colour and size you pick.</p>' +
      "</div>";
    els.product.hidden = false;
    els.productSheet.querySelector(".sheet-close").focus();
    lockPage();
  }

  function closeProduct(restoreFocus) {
    if (els.product.hidden) return;
    els.product.hidden = true;
    if (restoreFocus !== false && els.cart.hidden && els.menu.hidden) {
      unlockPage();
      restoreFocusTo();
    }
  }

  function addCurrentToBag() {
    const product = findProduct(els.productSheet.dataset.productId);
    if (!product) return;
    const colourId = selectedIn(els.productSheet, "colour", product.colours[0].id);
    const sizeId = selectedIn(els.productSheet, "size", product.sizes[0].id);
    const existing = state.lines.find(
      (line) => line.id === product.id && line.colourId === colourId && line.sizeId === sizeId,
    );
    if (existing) {
      existing.qty = clampQty(existing.qty + modalQty);
    } else {
      state.lines.push(
        hydrate({
          id: product.id,
          colourId: colourId,
          sizeId: sizeId,
          qty: modalQty,
        }),
      );
    }
    saveState();
    say(product.name + " added to your bag.");
    closeProduct(false);
    openCart();
  }

  function openCart() {
    closeMenu();
    if (!lastFocus && els.cart.hidden && els.product.hidden) lastFocus = document.activeElement;
    renderCart();
    els.cart.hidden = false;
    els.bagBtn.setAttribute("aria-expanded", "true");
    els.cartClose.focus();
    lockPage();
  }

  function closeCart() {
    if (els.cart.hidden) return;
    els.cart.hidden = true;
    els.bagBtn.setAttribute("aria-expanded", "false");
    if (els.product.hidden && els.menu.hidden) {
      unlockPage();
      restoreFocusTo();
    }
  }

  function openMenu() {
    if (!els.cart.hidden || !els.product.hidden) return;
    els.menu.hidden = false;
    els.menuBtn.setAttribute("aria-expanded", "true");
    els.menuBtn.textContent = "Close";
    document.body.classList.add("lock");
    const first = els.menu.querySelector("a");
    if (first) first.focus();
  }

  function closeMenu() {
    if (els.menu.hidden) return;
    els.menu.hidden = true;
    els.menuBtn.setAttribute("aria-expanded", "false");
    els.menuBtn.textContent = "Menu";
    if (els.cart.hidden && els.product.hidden) document.body.classList.remove("lock");
  }

  function lockPage() {
    document.body.classList.add("lock");
    els.mast.inert = true;
    els.main.inert = true;
    els.footer.inert = true;
  }

  function unlockPage() {
    document.body.classList.remove("lock");
    els.mast.inert = false;
    els.main.inert = false;
    els.footer.inert = false;
  }

  function restoreFocusTo() {
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
    lastFocus = null;
  }

  function scrollToShop() {
    const shop = document.getElementById("shop");
    shop.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function setCollection(id, shouldScroll) {
    state.collection = id;
    renderFilters();
    renderGrid();
    const name = id === "all" ? "All pieces" : collectionName(id);
    say("Showing " + name + ".");
    if (shouldScroll) scrollToShop();
  }

  function onCartClick(event) {
    const browse = event.target.closest('[data-act="browse"]');
    if (browse) {
      closeCart();
      setCollection("all", true);
      return;
    }
    const button = event.target.closest("[data-act]");
    if (!button || !els.cartBody.contains(button)) return;
    const index = Number(button.dataset.i);
    const line = state.lines[index];
    if (!line) return;
    if (button.dataset.act === "inc") {
      line.qty = clampQty(line.qty + 1);
      if (line.qty === 8) say("Eight is the most of one piece in a single order.");
    } else if (button.dataset.act === "dec") {
      line.qty = clampQty(line.qty - 1);
    } else if (button.dataset.act === "remove") {
      state.lines.splice(index, 1);
      say(line.name + " removed.");
    }
    saveState();
    renderCart('[data-i="' + index + '"][data-act="' + button.dataset.act + '"]');
  }

  function onCartChange(event) {
    if (event.target.name !== "delivery") return;
    state.delivery = event.target.value;
    saveState();
    renderCart('input[name="delivery"][value="' + CSS.escape(state.delivery) + '"]');
  }

  function focusables(root) {
    return Array.from(root.querySelectorAll("a, button, input, select, textarea")).filter((node) => {
      if (node.disabled) return false;
      return !!(node.offsetWidth || node.offsetHeight || node.getClientRects().length);
    });
  }

  function trap(event, root) {
    if (event.key !== "Tab") return;
    const items = focusables(root);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function bind() {
    renderStrip();
    renderFilters();
    renderGrid();
    renderCart();
    els.sort.value = state.sort;

    if (els.contactWa) {
      els.contactWa.href = waHref("Hello Adwoa Beads, I have a question about a piece.");
    }

    els.menuBtn.addEventListener("click", () => {
      if (els.menu.hidden) openMenu();
      else closeMenu();
    });
    els.menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    els.bagBtn.addEventListener("click", () => {
      if (els.cart.hidden) openCart();
      else closeCart();
    });
    els.cartClose.addEventListener("click", closeCart);
    els.cart.addEventListener("click", (event) => {
      if (event.target.dataset.close === "cart") closeCart();
    });
    els.cartBody.addEventListener("click", onCartClick);
    els.cartBody.addEventListener("change", onCartChange);

    els.product.addEventListener("click", (event) => {
      if (event.target.dataset.close === "product" || event.target.closest("[data-close='product']")) {
        closeProduct();
      }
      const qtyBtn = event.target.closest("[data-modal-qty]");
      if (qtyBtn) {
        modalQty = clampQty(modalQty + Number(qtyBtn.dataset.modalQty));
        const label = document.getElementById("modal-qty");
        if (label) label.textContent = String(modalQty);
      }
      if (event.target.closest("#add-btn")) addCurrentToBag();
    });

    els.strip.addEventListener("click", (event) => {
      const card = event.target.closest("[data-collection]");
      if (!card) return;
      setCollection(card.dataset.collection, true);
    });
    els.filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-collection]");
      if (!button) return;
      setCollection(button.dataset.collection, false);
    });
    els.grid.addEventListener("click", (event) => {
      const link = event.target.closest("[data-product]");
      if (!link) return;
      event.preventDefault();
      openProduct(link.dataset.product);
    });
    els.sort.addEventListener("change", () => {
      state.sort = els.sort.value;
      renderGrid();
      say("Sorted.");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!els.cart.hidden) closeCart();
        else if (!els.product.hidden) closeProduct();
        else if (!els.menu.hidden) closeMenu();
        return;
      }
      if (!els.cart.hidden) trap(event, els.cart);
      else if (!els.product.hidden) trap(event, els.product);
      else if (!els.menu.hidden) trap(event, els.mast);
    });

    const desktop = window.matchMedia("(min-width: 900px)");
    desktop.addEventListener("change", () => {
      if (desktop.matches) closeMenu();
    });

    const onScroll = () => {
      els.mast.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  bind();
})();
