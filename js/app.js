document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "techcore_cart";
  const AUTH_KEY = "techcore_auth_user";
  const WHATSAPP_PHONE = "51973040666";
  const CURRENCY_SYMBOL = "S/";
  const STORE_ADDRESS = "Pje.Inca Roca y Chasqui, Cusco, Perú";
  const currentPage = window.location.pathname.toLowerCase();
  const isLoginPage = currentPage.endsWith("/login.html") || currentPage.endsWith("login.html");
  const isCatalogPage = currentPage.endsWith("/catalogo.html") || currentPage.endsWith("catalogo.html");
  const isDetailPage = currentPage.endsWith("/detalle.html") || currentPage.endsWith("detalle.html");
  const phoneCatalog = [
    {
      id: "samsung-s24-ultra",
      brand: "Samsung",
      name: "Samsung Galaxy S24 Ultra",
      price: 4799,
      features: ["5G", "AMOLED", "Camara Pro", "IA"],
      storage: "256GB / 512GB",
      description: "Pantalla AMOLED de 6.8 pulgadas, Snapdragon 8 Gen 3, IA avanzada y camara principal de 200MP para fotografia profesional.",
      image:
        "https://touchkingpe.com/wp-content/uploads/2023/11/samsungs24ultra.png",
    },
    {
      id: "iphone-16-pro-max",
      brand: "Apple",
      name: "iPhone 16 Pro Max",
      price: 5599,
      features: ["5G", "Camara Pro", "IA"],
      storage: "256GB / 1TB",
      description: "Diseno premium en titanio, nuevo chip de alto rendimiento, autonomia mejorada y sistema de camaras con zoom optico avanzado.",
      image:
        "https://images.unsplash.com/photo-1726587912121-ea21fcc57ff8?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: "xiaomi-14-ultra",
      brand: "Xiaomi",
      name: "Xiaomi 14 Ultra",
      price: 4299,
      features: ["5G", "AMOLED", "Camara Pro", "IA"],
      storage: "512GB",
      description: "Sensor de una pulgada con lentes Leica, pantalla AMOLED LTPO y carga ultra rapida para uso profesional diario.",
      image:
        "https://i02.appmifile.com/mi-com-product/fly-birds/xiaomi-14-ultra/m/1e1b0e82313bbcffd3269430707fb77c.jpg",
    },
    {
      id: "google-pixel-9-pro",
      brand: "Google",
      name: "Google Pixel 9 Pro",
      price: 3899,
      features: ["5G", "AMOLED", "IA"],
      storage: "256GB / 512GB",
      description: "Experiencia Android pura, fotografia computacional de alto nivel y funciones de IA para productividad y edicion inteligente.",
      image:
        "https://novoxperu.com/cdn/shop/files/GOOGLEPIXEL9PROXL.jpg?v=1772661106",
    },
    {
      id: "oneplus-12",
      brand: "OnePlus",
      name: "OnePlus 12",
      price: 3299,
      features: ["5G", "AMOLED", "Camara Pro"],
      storage: "256GB",
      description: "Fluidez extrema, carga super rapida de 100W y gran rendimiento para gaming, multitarea y creacion de contenido.",
      image:
        "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-green.png",
    },
    {
      id: "honor-magic6-pro",
      brand: "Honor",
      name: "Honor Magic6 Pro",
      price: 3499,
      features: ["5G", "AMOLED", "Camara Pro", "IA"],
      storage: "512GB",
      description: "Camara teleobjetivo de alto nivel, pantalla brillante para exterior y bateria optimizada con excelente autonomia.",
      image:
        "https://los40.com/resizer/v2/6M4YQWNW6FADJAFCGIFYT5HKAA.jpg?auth=9f49381618d1250efb769c5fd6ceafa8a7d8253c4ba81c0f03b3ce9b38dc7db7&quality=70&width=650&height=650&smart=true",
    },
  ];

  const redirectSelector = "button[data-href], .js-nav[data-href]";
  const addCartSelector = "button[data-add-cart], button";

  const toNumber = (priceText) => {
    if (!priceText) return 0;
    const cleaned = priceText.replace(/[^\d,.\s]/g, "").trim();
    if (!cleaned) return 0;
    const compact = cleaned.replace(/\s/g, "");
    if (compact.includes(",") && compact.includes(".")) {
      return Number(compact.replace(/\./g, "").replace(",", ".")) || 0;
    }
    if (compact.includes(".")) {
      const parts = compact.split(".");
      if (parts[parts.length - 1].length === 3) {
        return Number(compact.replace(/\./g, "")) || 0;
      }
    }
    return Number(compact.replace(",", ".")) || 0;
  };

  const formatPrice = (value) =>
    `${CURRENCY_SYMBOL} ${new Intl.NumberFormat("es-PE", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value)}`;

  const loadCart = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const saveCart = (cart) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  };

  const loadAuthUser = () => {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY));
    } catch {
      return null;
    }
  };

  const saveAuthUser = (user) => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  };

  const clearAuthUser = () => {
    localStorage.removeItem(AUTH_KEY);
  };

  let cart = loadCart();
  let authUser = loadAuthUser();

  const normalizePricesToSoles = () => {
    document.querySelectorAll("span, p, h2, h3, h4").forEach((node) => {
      const text = (node.textContent || "").trim();
      if (!text.includes("€")) return;
      node.textContent = text.replace(/€/g, "").trim();
      if (/\d/.test(node.textContent || "")) {
        node.textContent = `${CURRENCY_SYMBOL} ${node.textContent}`;
      }
    });
  };

  const injectMapSection = () => {
    if (isLoginPage) return;
    const footer = document.querySelector("footer");
    if (!footer || document.getElementById("storeMapSection")) return;

    const section = document.createElement("section");
    section.id = "storeMapSection";
    section.className = "map-section";
    section.innerHTML = `
      <div class="map-content">
        <h2>Encuentranos</h2>
        <p>${STORE_ADDRESS}</p>
        <iframe
          title="Ubicacion de la tienda"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=${encodeURIComponent(STORE_ADDRESS)}&output=embed">
        </iframe>
      </div>
    `;

    footer.parentNode.insertBefore(section, footer);
  };

  const injectProFooter = () => {
    const footer = document.querySelector("footer");
    if (!footer || footer.dataset.proFooterApplied === "true") return;
    footer.dataset.proFooterApplied = "true";
    footer.className = "w-full px-3 md:px-5 py-3 bg-transparent text-on-primary dark:text-on-tertiary";
    footer.innerHTML = `
      <div class="max-w-[1280px] mx-auto w-full rounded-xl bg-primary dark:bg-tertiary px-6 md:px-10 py-xl shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-lg">
          <div class="md:col-span-2">
            <h3 class="font-display-lg text-display-lg font-black">TECH.CORE</h3>
            <p class="mt-sm text-on-primary-container dark:text-on-tertiary-container max-w-md">
              Tienda oficial de celulares premium con asesoría especializada, envío rápido y soporte postventa.
            </p>
          </div>
          <div>
            <p class="font-label-caps text-label-caps uppercase opacity-70 mb-sm">Explorar</p>
            <div class="flex flex-col gap-xs">
              <a class="hover:text-secondary transition-colors" href="index.html">Inicio</a>
              <a class="hover:text-secondary transition-colors" href="catalogo.html">Catálogo</a>
              <a class="hover:text-secondary transition-colors js-account-link" href="login.html">Mi cuenta</a>
            </div>
          </div>
          <div>
            <p class="font-label-caps text-label-caps uppercase opacity-70 mb-sm">Ayuda</p>
            <div class="flex flex-col gap-xs">
              <a class="hover:text-secondary transition-colors" href="#">Soporte</a>
              <a class="hover:text-secondary transition-colors" href="#">Envíos</a>
              <a class="hover:text-secondary transition-colors" href="#">Garantía</a>
            </div>
          </div>
        </div>
        <div class="mt-lg pt-md border-t border-on-primary/20 text-on-primary-container dark:text-on-tertiary-container text-sm">
          © 2026 TECH.CORE. Todos los derechos reservados.
        </div>
      </div>
    `;
  };

  const getSelectedProduct = () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("product");
    if (!productId) return null;
    return phoneCatalog.find((item) => item.id === productId) || null;
  };

  const initializeDetailPage = () => {
    if (!isDetailPage) return;
    const product = getSelectedProduct();
    if (!product) return;

    const detailName = document.getElementById("detailName");
    const detailDescription = document.getElementById("detailDescription");
    const detailPrice = document.getElementById("detailPrice");
    const detailHeroImage = document.getElementById("detailHeroImage");
    const addButton = document.querySelector("button.btn-outline-animated");
    const colorButtons = Array.from(document.querySelectorAll(".detail-color-btn"));
    const storageButtons = Array.from(document.querySelectorAll(".detail-storage-btn"));
    const availabilityInfo = document.getElementById("detailAvailabilityInfo");

    if (detailName) detailName.textContent = product.name;
    if (detailDescription) detailDescription.textContent = product.description;
    if (detailPrice) detailPrice.textContent = formatPrice(product.price);
    if (detailHeroImage) detailHeroImage.src = product.image;

    const storageList = product.storage
      .split("/")
      .map((item) => item.trim())
      .filter(Boolean);

    let selectedColor = "";
    let selectedStorage = "";

    const randomAvailable = () => Math.random() > 0.35;

    colorButtons.forEach((button) => {
      const available = randomAvailable();
      button.dataset.available = available ? "true" : "false";
      button.classList.toggle("detail-option-unavailable", !available);
      if (available && !selectedColor) {
        selectedColor = button.dataset.color || "";
        button.classList.add("detail-option-selected");
      }
      button.title = available
        ? `${button.dataset.color || "Color"} disponible`
        : `${button.dataset.color || "Color"} agotado`;
    });

    storageButtons.forEach((button, index) => {
      const text = storageList[index] || button.dataset.storage || button.textContent?.trim() || "";
      button.textContent = text;
      button.dataset.storage = text;
      const shouldShow = index < storageList.length;
      button.classList.toggle("hidden", !shouldShow);
      if (!shouldShow) return;

      const available = randomAvailable();
      button.dataset.available = available ? "true" : "false";
      button.classList.toggle("detail-option-unavailable", !available);
      if (available && !selectedStorage) {
        selectedStorage = text;
        button.classList.add("detail-option-selected");
      }
      button.title = available ? `${text} disponible` : `${text} agotado`;
    });

    const updateAvailability = () => {
      const selectedColorButton = colorButtons.find((btn) => btn.dataset.color === selectedColor);
      const selectedStorageButton = storageButtons.find(
        (btn) => !btn.classList.contains("hidden") && btn.dataset.storage === selectedStorage
      );

      const available =
        !!selectedColorButton &&
        !!selectedStorageButton &&
        selectedColorButton.dataset.available === "true" &&
        selectedStorageButton.dataset.available === "true";

      if (availabilityInfo) {
        if (!selectedColor || !selectedStorage) {
          availabilityInfo.textContent =
            "Selecciona color y almacenamiento para validar disponibilidad.";
          availabilityInfo.classList.remove("detail-availability-ok", "detail-availability-bad");
        } else if (available) {
          availabilityInfo.textContent = `Disponible: ${selectedColor} · ${selectedStorage}`;
          availabilityInfo.classList.add("detail-availability-ok");
          availabilityInfo.classList.remove("detail-availability-bad");
        } else {
          availabilityInfo.textContent = `Agotado: ${selectedColor} · ${selectedStorage}`;
          availabilityInfo.classList.add("detail-availability-bad");
          availabilityInfo.classList.remove("detail-availability-ok");
        }
      }

      if (addButton) {
        addButton.dataset.productName = `${product.name} (${selectedColor || "Color"}, ${
          selectedStorage || "Storage"
        })`;
        addButton.dataset.productPrice = String(product.price);
        addButton.dataset.addCart = "true";
        addButton.disabled = !available;
        addButton.classList.toggle("opacity-50", !available);
        addButton.classList.toggle("cursor-not-allowed", !available);
      }
    };

    colorButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.available !== "true") return;
        selectedColor = button.dataset.color || "";
        colorButtons.forEach((item) => item.classList.remove("detail-option-selected"));
        button.classList.add("detail-option-selected");
        updateAvailability();
      });
    });

    storageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.available !== "true" || button.classList.contains("hidden")) return;
        selectedStorage = button.dataset.storage || "";
        storageButtons.forEach((item) => item.classList.remove("detail-option-selected"));
        button.classList.add("detail-option-selected");
        updateAvailability();
      });
    });

    updateAvailability();
  };

  const buildCatalogCard = (product) => `
    <article class="group bg-white rounded-lg overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col h-full">
      <a class="relative h-72 bg-surface-container-low overflow-hidden block" href="detalle.html?product=${product.id}">
        <img class="w-full h-full object-contain p-md group-hover:scale-105 transition-transform duration-500" src="${product.image}" alt="${product.name}"/>
        <span class="absolute top-sm left-sm bg-secondary text-white font-label-caps text-[10px] uppercase px-sm py-xs rounded-full">Nuevo</span>
      </a>
      <div class="p-md flex flex-col flex-grow">
        <p class="font-label-caps text-label-caps text-on-surface-variant uppercase mb-xs">${product.brand}</p>
        <a class="font-headline-md text-[20px] text-primary mb-sm hover:text-secondary" href="detalle.html?product=${product.id}">${product.name}</a>
        <p class="text-on-surface-variant text-sm mb-md">${product.storage} · ${product.features.join(" · ")}</p>
        <div class="mt-auto flex justify-between items-center gap-sm">
          <span class="font-price-display text-price-display text-secondary">${formatPrice(product.price)}</span>
          <div class="flex gap-xs">
            <a class="btn-link border border-primary text-primary px-sm py-xs rounded-lg text-xs uppercase font-bold inline-flex items-center" href="detalle.html?product=${product.id}">Descripcion</a>
            <button class="bg-secondary text-white font-label-caps text-label-caps uppercase px-md py-sm rounded-lg active:scale-95 transition-all btn-primary-animated js-add-cart" data-add-cart="true" data-product-name="${product.name}" data-product-price="${product.price}" data-product-image="${product.image}" type="button">Añadir</button>
          </div>
        </div>
      </div>
    </article>
  `;

  const initializeCatalogPage = () => {
    if (!isCatalogPage) return;
    const grid = document.getElementById("catalogGrid");
    const emptyState = document.getElementById("catalogEmpty");
    const brandFilter = document.getElementById("brandFilter");
    const priceFilter = document.getElementById("priceFilter");
    const featureFilter = document.getElementById("featureFilter");
    if (!grid || !brandFilter || !priceFilter || !featureFilter) return;

    const applyFilters = () => {
      const brandValue = brandFilter.value;
      const priceValue = priceFilter.value;
      const featureValue = featureFilter.value;

      const filtered = phoneCatalog.filter((product) => {
        const byBrand = brandValue === "all" || product.brand === brandValue;
        const byFeature = featureValue === "all" || product.features.includes(featureValue);
        let byPrice = true;
        if (priceValue !== "all") {
          const [min, max] = priceValue.split("-").map(Number);
          byPrice = product.price >= min && product.price <= max;
        }
        return byBrand && byFeature && byPrice;
      });

      grid.innerHTML = filtered.map(buildCatalogCard).join("");
      if (emptyState) {
        emptyState.classList.toggle("hidden", filtered.length > 0);
      }
      bindAddToCartButtons();
    };

    [brandFilter, priceFilter, featureFilter].forEach((select) => {
      select.addEventListener("change", applyFilters);
    });

    applyFilters();
  };

  const setupAuthUI = () => {
    const accountLinks = document.querySelectorAll(
      "a[href='detalle.html'], a[href='login.html'], .js-account-link"
    );
    accountLinks.forEach((link) => {
      if (!(link instanceof HTMLAnchorElement)) return;
      link.href = authUser ? "detalle.html" : "login.html";
    });

    const authContainer = document.getElementById("authQuickActionContainer");
    
    if (authContainer) {
      if (authUser) {
        authContainer.innerHTML = `
          <div class="relative flex items-center gap-xs cursor-pointer group py-2">
            <span class="material-symbols-outlined text-[18px]">account_circle</span>
            <span class="max-w-[100px] truncate">${authUser.name || authUser.email.split('@')[0]}</span>
            <div id="logoutDropdown" class="hidden absolute top-full right-0 mt-1 bg-white dark:bg-primary-container border border-surface-container-highest shadow-xl rounded-lg overflow-hidden z-50 min-w-[120px]">
              <button id="logoutBtn" class="w-full px-md py-sm text-left hover:bg-surface-container transition-colors text-error font-bold flex items-center gap-xs">
                <span class="material-symbols-outlined text-[18px]">logout</span>
                Salir
              </button>
            </div>
          </div>
        `;
        authContainer.classList.remove("hidden");
        authContainer.classList.add("flex");

        const toggleTrigger = authContainer.querySelector('div');
        const dropdown = document.getElementById("logoutDropdown");
        const logoutBtn = document.getElementById("logoutBtn");

        toggleTrigger.onclick = (e) => {
          e.stopPropagation();
          dropdown.classList.toggle("hidden");
        };

        logoutBtn.onclick = (e) => {
          e.stopPropagation();
          clearAuthUser();
          window.location.href = "login.html";
        };

        // Close on click outside
        document.addEventListener('click', () => {
          dropdown.classList.add("hidden");
        });
      } else {
        authContainer.innerHTML = `
          <a href="login.html" class="bg-primary text-on-primary px-md py-xs rounded-full font-label-caps text-[10px] uppercase hover:bg-secondary transition-colors">
            Acceder
          </a>
        `;
        authContainer.classList.remove("hidden");
        authContainer.classList.add("flex");
      }
    }
  };

  const setupLoginPage = () => {
    if (!isLoginPage) return;

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const loginFeedback = document.getElementById("loginFeedback");

    if (togglePassword && passwordInput) {
      togglePassword.addEventListener("click", () => {
        const isHidden = passwordInput.type === "password";
        passwordInput.type = isHidden ? "text" : "password";
        togglePassword.textContent = isHidden ? "visibility_off" : "visibility";
      });
    }

    if (!loginForm || !emailInput || !passwordInput) return;

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();

      if (!email || !password || password.length < 4) {
        if (loginFeedback) {
          loginFeedback.textContent = "Verifica tu correo y contraseña.";
          loginFeedback.classList.add("is-error");
        }
        return;
      }

      const name = email.split("@")[0] || "Usuario";
      saveAuthUser({ email, name });
      if (loginFeedback) {
        loginFeedback.textContent = "Ingreso exitoso. Redirigiendo...";
        loginFeedback.classList.remove("is-error");
      }

      setTimeout(() => {
        window.location.href = "index.html";
      }, 700);
    });
  };

  const cartRoot = document.createElement("aside");
  cartRoot.className = "cart-panel";
  cartRoot.innerHTML = `
    <button class="cart-fab" id="cartToggle" type="button" aria-label="Abrir carrito">
      <span class="material-symbols-outlined">shopping_cart</span>
      <span class="cart-count" id="cartCount">0</span>
    </button>
    <div class="cart-drawer" id="cartDrawer">
      <div class="cart-header">
        <h3>Tu carrito</h3>
        <button id="cartClose" type="button" class="cart-icon-btn" aria-label="Cerrar carrito">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div id="cartItems" class="cart-items"></div>
      <div class="cart-footer">
        <p class="cart-total-line"><span>Subtotal</span><strong id="cartSubtotal">S/ 0</strong></p>
        <div class="cart-actions">
          <button id="clearCart" type="button" class="cart-clear-btn">Vaciar</button>
          <a id="sendWhatsApp" class="cart-wa-btn" target="_blank" rel="noopener noreferrer">Enviar por WhatsApp</a>
        </div>
      </div>
    </div>
  `;
  if (!isLoginPage) {
    document.body.appendChild(cartRoot);
  }

  const cartDrawer = document.getElementById("cartDrawer");
  const cartToggle = document.getElementById("cartToggle");
  const cartClose = document.getElementById("cartClose");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const sendWhatsApp = document.getElementById("sendWhatsApp");
  const clearCart = document.getElementById("clearCart");

  const setWhatsAppLink = () => {
    if (!sendWhatsApp) return;
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    if (!cart.length) {
      sendWhatsApp.href = "#";
      sendWhatsApp.classList.add("is-disabled");
      return;
    }

    const lines = cart.map(
      (item) =>
        `- ${item.name} x${item.qty} (${formatPrice(item.price)} c/u = ${formatPrice(
          item.price * item.qty
        )})`
    );
    const message = [
      "Hola, quiero hacer este pedido:",
      "",
      ...lines,
      "",
      `Total: ${formatPrice(subtotal)}`,
    ].join("\n");

    sendWhatsApp.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
      message
    )}`;
    sendWhatsApp.classList.remove("is-disabled");
  };

  const renderCart = () => {
    if (!cartItems || !cartCount || !cartSubtotal) return;
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);

    cartCount.textContent = String(totalQty);
    cartSubtotal.textContent = formatPrice(subtotal);

    if (!cart.length) {
      cartItems.innerHTML = `<p class="cart-empty">No has agregado productos.</p>`;
      setWhatsAppLink();
      return;
    }

    cartItems.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div style="display:flex; gap:10px; align-items:flex-start;">
          <img src="${item.image || "https://via.placeholder.com/44x44?text=+"}" alt="${
          item.name
        }" style="width:44px;height:44px;border-radius:8px;object-fit:cover;border:1px solid #e2e2e4;" />
          <div>
            <p class="cart-item-name">${item.name}</p>
            <p class="cart-item-price">${formatPrice(item.price)} c/u</p>
          </div>
        </div>
        <div class="cart-item-actions">
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </div>
    `
      )
      .join("");

    setWhatsAppLink();
  };

  const addToCart = (product) => {
    if (!product.name || product.price <= 0) return;

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    renderCart();
    if (cartDrawer) cartDrawer.classList.add("is-open");
  };

  const getProductFromButton = (button) => {
    if (button.dataset.productName && button.dataset.productPrice) {
      const name = button.dataset.productName;
      const price = toNumber(button.dataset.productPrice);
      const image = button.dataset.productImage || "";
      return { id: name.toLowerCase().replace(/\s+/g, "-"), name, price, image };
    }

    const card =
      button.closest(".group") ||
      button.closest("[class*='rounded']") ||
      button.closest("section");
    if (!card) return null;

    const nameNode = card.querySelector("h3, h4, h2");
    const imageNode = card.querySelector("img");
    const priceNode = Array.from(card.querySelectorAll("span")).find((span) =>
      /€|S\//.test(span.textContent || "")
    );

    const name = nameNode?.textContent?.trim() || "Producto";
    const price = toNumber(priceNode?.textContent || "");
    const image = imageNode?.getAttribute("src") || "";
    return { id: name.toLowerCase().replace(/\s+/g, "-"), name, price, image };
  };

  document.querySelectorAll(redirectSelector).forEach((element) => {
    element.addEventListener("click", () => {
      if (element.dataset.addCart === "true" || element.classList.contains("js-add-cart")) {
        return;
      }
      const target = element.dataset.href;
      if (target) {
        window.location.href = target;
      }
    });
  });

  const bindAddToCartButtons = () => {
    document.querySelectorAll(addCartSelector).forEach((button) => {
      const label = (button.textContent || "").toLowerCase();
      const icon = button.querySelector(".material-symbols-outlined")?.textContent?.trim();
      const shouldAdd =
        label.includes("añadir") || icon === "add" || button.dataset.addCart === "true";
      if (!shouldAdd) return;

      if (button.dataset.cartBound === "true") return;
      button.dataset.cartBound = "true";
      button.dataset.addCart = "true";
      button.classList.add("js-add-cart");

      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const product = getProductFromButton(button);
        if (product) {
          addToCart(product);
        }
      });
    });
  };

  initializeDetailPage();
  initializeCatalogPage();

  bindAddToCartButtons();

  cartItems?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.classList.contains("qty-btn")) return;

    const id = target.dataset.id;
    const action = target.dataset.action;
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    if (action === "inc") item.qty += 1;
    if (action === "dec") item.qty -= 1;
    cart = cart.filter((entry) => entry.qty > 0);
    saveCart(cart);
    renderCart();
  });

  clearCart?.addEventListener("click", () => {
    cart = [];
    saveCart(cart);
    renderCart();
  });

  cartToggle?.addEventListener("click", () => {
    cartDrawer?.classList.toggle("is-open");
  });

  cartClose?.addEventListener("click", () => {
    cartDrawer?.classList.remove("is-open");
  });

  sendWhatsApp?.addEventListener("click", (event) => {
    if (!cart.length) {
      event.preventDefault();
    }
  });

  setupAuthUI();
  setupLoginPage();
  injectProFooter();
  setupAuthUI();
  if (!isLoginPage) {
    renderCart();
    normalizePricesToSoles();
    injectMapSection();
  }
});
