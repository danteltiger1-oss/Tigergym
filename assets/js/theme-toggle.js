/* Tiger Gym Equipment Supplier — Light / Dark Theme Switch & Drawer UX Controller */
(function () {
    "use strict";

    var STORAGE_KEY = "tiger-theme";

    function getTheme() {
        try {
            var stored = localStorage.getItem(STORAGE_KEY);
            if (stored === "dark" || stored === "light") return stored;
        } catch (e) { /* storage blocked */ }
        return "light";
    }

    function applyTheme(theme) {
        var isDark = theme === "dark";
        document.documentElement.dataset.theme = theme;
        var meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) {
            meta.setAttribute("content", theme);
        }

        var targetLogo = isDark ? "assets/images/logo-2.svg" : "assets/images/logo.svg";
        try {
            var rawCms = localStorage.getItem("tiger-site-cms-v1");
            if (rawCms) {
                var cms = JSON.parse(rawCms);
                if (cms && cms.branding) {
                    var custom = isDark
                        ? (cms.branding.customLogoDark || cms.branding.customLogoLight)
                        : cms.branding.customLogoLight;
                    if (custom) targetLogo = custom;
                }
            }
        } catch (e) { /* ignore */ }
        var logos = document.querySelectorAll(
            ".header-logo img, .footer-logo img, .mobile-nav .res-log img"
        );
        for (var i = 0; i < logos.length; i++) {
            logos[i].setAttribute("src", targetLogo);
        }

        var buttons = document.querySelectorAll(".tiger-theme-toggle");
        for (var j = 0; j < buttons.length; j++) {
            buttons[j].setAttribute("aria-pressed", isDark ? "true" : "false");
            buttons[j].setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );
        }
    }

    function toggleTheme() {
        var next = getTheme() === "dark" ? "light" : "dark";
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (e) { /* storage blocked */ }
        applyTheme(next);
    }

    function initDrawers() {
        var desktopDrawer = document.querySelector(".mobile-nav.desktop-menu");
        var mobileDrawer = document.getElementById("mobile-nav");
        var desktopBtn = document.getElementById("desktop-menu");
        var mobileBtn = document.getElementById("mobile-menu");

        // Add backdrop element for click-outside dismiss
        var backdrop = document.querySelector(".tiger-menu-backdrop");
        if (!backdrop) {
            backdrop = document.createElement("div");
            backdrop.className = "tiger-menu-backdrop";
            document.body.appendChild(backdrop);
        }

        function syncBackdrop() {
            var anyOpen =
                (desktopDrawer && desktopDrawer.classList.contains("open")) ||
                (mobileDrawer && mobileDrawer.classList.contains("open"));
            backdrop.classList.toggle("open", !!anyOpen);
        }

        function closeAllDrawers() {
            if (desktopDrawer) desktopDrawer.classList.remove("open");
            if (mobileDrawer) mobileDrawer.classList.remove("open");
            if (desktopBtn) desktopBtn.classList.remove("open");
            if (mobileBtn) mobileBtn.classList.remove("open");
            syncBackdrop();
        }

        // Inject crisp close button into desktop slide-out info drawer
        if (desktopDrawer && !desktopDrawer.querySelector(".tiger-drawer-close")) {
            var closeBtn = document.createElement("button");
            closeBtn.type = "button";
            closeBtn.className = "tiger-drawer-close";
            closeBtn.setAttribute("aria-label", "Close menu");
            closeBtn.innerHTML = "&times;";
            closeBtn.addEventListener("click", closeAllDrawers);
            desktopDrawer.insertBefore(closeBtn, desktopDrawer.firstChild);
        }

        // Sync backdrop after custom.js click handlers toggle `.open`
        if (desktopBtn) {
            desktopBtn.addEventListener("click", function () {
                if (mobileDrawer) mobileDrawer.classList.remove("open");
                if (mobileBtn) mobileBtn.classList.remove("open");
                setTimeout(syncBackdrop, 0);
            });
        }
        if (mobileBtn) {
            mobileBtn.addEventListener("click", function () {
                if (desktopDrawer) desktopDrawer.classList.remove("open");
                if (desktopBtn) desktopBtn.classList.remove("open");
                setTimeout(syncBackdrop, 0);
            });
        }
        var resCross = document.getElementById("res-cross");
        if (resCross) {
            resCross.addEventListener("click", function () {
                setTimeout(syncBackdrop, 0);
            });
        }

        backdrop.addEventListener("click", closeAllDrawers);
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeAllDrawers();
        });
    }

    var CATALOG_KEY = "tiger-catalog-v1";
    var INQUIRIES_KEY = "tiger-inquiries-v1";
    var AUTH_KEY = "tiger-admin-session";
    var CART_KEY = "tiger-quote-cart-v1";

    var DEFAULT_CATALOG = [
        { id: "p1", sku: "TGR-PR-900", name: "Tiger Pro Commercial Power Rack", category: "Strength", price: 185000, stock: 8, image: "assets/images/prod-power-rack.jpg", desc: "11-gauge 75x75mm commercial steel squat cage with J-cups, spotter arms, and plate storage pegs." },
        { id: "p2", sku: "TGR-TM-900", name: "Tiger T-900 Commercial Treadmill", category: "Cardio", price: 245000, stock: 5, image: "assets/images/prod-treadmill.jpg", desc: "Continuous-duty 4.0 HP AC commercial treadmill with wide cushioned running deck and LED display." },
        { id: "p3", sku: "TGR-DB-50", name: "Rubber Hex Dumbbell Set & Rack", category: "Free Weights", price: 145000, stock: 12, image: "assets/images/prod-dumbbells.jpg", desc: "Complete 2.5kg to 50kg commercial rubber-coated hex dumbbell pairs with 3-tier steel rack." },
        { id: "p4", sku: "TGR-BB-150", name: "Olympic Barbell & 150kg Bumper Set", category: "Free Weights", price: 92000, stock: 15, image: "assets/images/prod-barbell-plates.jpg", desc: "Competition 20kg chrome Olympic barbell paired with 150kg calibrated rubber bumper plates." },
        { id: "p5", sku: "TGR-CC-200", name: "Dual Pulley Cable Crossover Machine", category: "Functional", price: 265000, stock: 4, image: "assets/images/prod-cable-crossover.jpg", desc: "Commercial twin-stack adjustable cable crossover with aircraft-grade cables and pull-up bridge." },
        { id: "p6", sku: "TGR-WB-350", name: "Commercial Adjustable FID Weight Bench", category: "Strength", price: 38500, stock: 18, image: "assets/images/prod-weight-bench.jpg", desc: "Heavy-duty flat, incline, and decline adjustable bench with double-stitched sweat-proof upholstery." },
        { id: "p7", sku: "TGR-SB-400", name: "Tiger S-Pro Magnetic Spin Bike", category: "Cardio", price: 64000, stock: 14, image: "assets/images/prod-spin-bike.jpg", desc: "Whisper-quiet magnetic resistance indoor cycling bike with heavy flywheel and multi-position bars." },
        { id: "p8", sku: "TGR-RW-500", name: "Commercial Air & Magnetic Rower", category: "Cardio", price: 118000, stock: 3, image: "assets/images/prod-rowing-machine.jpg", desc: "Aluminum monorail indoor ergometer rower built for high-intensity studio and commercial club use." },
        { id: "p9", sku: "TGR-KB-32", name: "Competition Cast Iron Kettlebell Set", category: "Free Weights", price: 48000, stock: 20, image: "assets/images/prod-kettlebells.jpg", desc: "Powder-coated cast iron kettlebells (8kg to 32kg) with smooth competition handles." }
    ];

    var SEED_INQUIRIES = [
        { id: "inq1", name: "David Mwangi", email: "dmwangi@kilimaniiron.co.ke", phone: "+254722114890", subject: "Commercial Gym Full Setup", message: "Looking to outfit a 4,500 sq ft commercial gym in Kilimani with 4 power racks, 6 AC treadmills, cable crossover, and 20mm rubber flooring.", status: "New", date: "2026-12-24" },
        { id: "inq2", name: "Sarah Otieno", email: "sarah@westlandswellness.co.ke", phone: "+254710884321", subject: "Strength & Cardio Machines", message: "Please share a proforma invoice for 3 Tiger T-900 Commercial Treadmills and 6 S-Pro Magnetic Spin Bikes with delivery to Westlands.", status: "Quoted", date: "2026-12-22" },
        { id: "inq3", name: "Peter Njoroge", email: "pnjoroge@karenhomes.co.ke", phone: "+254733559012", subject: "Home Gym Equipment Package", message: "Interested in the Home Gym Pro Package (Power Rack, Olympic barbell set, adjustable bench, and rubber mats) installed in Karen.", status: "In Progress", date: "2026-12-20" },
        { id: "inq4", name: "Hassan Bakari", email: "hassan@coastalathletic.co.ke", phone: "+254798442100", subject: "Wholesale & Bulk Order", message: "Requesting bulk freight quote to Mombasa for 2 full urethane hex dumbbell rack sets and 4 commercial FID weight benches.", status: "Won", date: "2026-12-18" }
    ];

    function getWhatsAppDigits() {
        var phoneDigits = "254769089673";
        try {
            var raw = localStorage.getItem("tiger-site-cms-v1");
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && parsed.branding && parsed.branding.phone) {
                    var clean = parsed.branding.phone.replace(/\D/g, "");
                    if (clean.length >= 9) phoneDigits = clean;
                }
            }
        } catch (e) { /* ignore */ }
        return phoneDigits;
    }

    function formatKSh(num) {
        return "KSh " + Number(num || 0).toLocaleString("en-KE");
    }

    function getCatalogItems() {
        try {
            var raw = localStorage.getItem(CATALOG_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            }
            var rawCms = localStorage.getItem("tiger-site-cms-v1");
            if (rawCms) {
                var cms = JSON.parse(rawCms);
                if (cms && Array.isArray(cms.catalog) && cms.catalog.length > 0) return cms.catalog;
            }
        } catch (e) { /* ignore */ }
        return DEFAULT_CATALOG.slice();
    }

    /* Toast feedback */
    var toastTimer = null;
    function showToast(msg) {
        var el = document.getElementById("tigerStoreToast");
        if (!el) {
            el = document.createElement("div");
            el.id = "tigerStoreToast";
            el.className = "tiger-toast";
            el.setAttribute("role", "status");
            el.setAttribute("aria-live", "polite");
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
    }

    /* Live Quote Cart State */
    function loadCart() {
        try {
            var raw = localStorage.getItem(CART_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) { /* ignore */ }
        return [];
    }

    function saveCart(items) {
        try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) { /* ignore */ }
        updateCartBadge();
        renderCartPage();
    }

    function addToCart(item) {
        var cart = loadCart();
        var existing = cart.find(function (c) { return c.id === item.id; });
        if (existing) {
            existing.qty = (Number(existing.qty) || 1) + 1;
        } else {
            cart.push({
                id: item.id,
                sku: item.sku || "",
                name: item.name,
                price: Number(item.price || 0),
                image: item.image || "assets/images/prod-power-rack.jpg",
                qty: 1
            });
        }
        saveCart(cart);
        showToast("Added " + item.name + " to Quote Cart");
    }

    function updateCartBadge() {
        var totalQty = loadCart().reduce(function (sum, c) { return sum + (Number(c.qty) || 1); }, 0);
        document.querySelectorAll(".tiger-cart-badge").forEach(function (b) {
            b.textContent = String(totalQty);
            b.hidden = totalQty === 0;
        });
    }

    function mountNavbarCartPill() {
        var extras = document.querySelector(".header-style-one .extras");
        if (!extras || extras.querySelector(".tiger-cart-pill")) return;
        var pill = document.createElement("a");
        pill.href = "cart";
        pill.className = "tiger-cart-pill";
        pill.setAttribute("aria-label", "View Quote Cart");

        var ic = document.createElement("i");
        ic.className = "fa-solid fa-bag-shopping";
        ic.setAttribute("aria-hidden", "true");

        var lbl = document.createElement("span");
        lbl.className = "tg-cart-lbl";
        lbl.textContent = "Quote";

        var badge = document.createElement("span");
        badge.className = "tiger-cart-badge";
        badge.hidden = true;
        badge.textContent = "0";

        pill.append(ic, lbl, badge);
        var toggleBtn = extras.querySelector(".tiger-theme-toggle");
        if (toggleBtn) {
            extras.insertBefore(pill, toggleBtn);
        } else {
            extras.appendChild(pill);
        }
        updateCartBadge();
    }

    function saveInquiryToAdmin(entry) {
        try {
            var raw = localStorage.getItem(INQUIRIES_KEY);
            var list = raw ? JSON.parse(raw) : SEED_INQUIRIES.slice();
            if (!Array.isArray(list)) list = SEED_INQUIRIES.slice();
            list.unshift({
                id: "inq-" + Date.now(),
                name: entry.name || "Website Visitor",
                email: entry.email || "Not provided",
                phone: entry.phone || "Not provided",
                subject: entry.subject || "Equipment Quote Inquiry",
                message: entry.message || "Requested a call back from Tiger Gym Equipment Supplier.",
                status: "New",
                date: new Date().toISOString().slice(0, 10)
            });
            localStorage.setItem(INQUIRIES_KEY, JSON.stringify(list));
            if (window.TigerCMS && typeof window.TigerCMS.save === "function") {
                var siteObj = window.TigerCMS.loadLocal();
                if (siteObj && typeof siteObj === "object") {
                    siteObj.inquiries = list;
                    window.TigerCMS.save(siteObj);
                }
            }
            return true;
        } catch (e) {
            return false;
        }
    }

    function showFormStatus(form, text, isError) {
        var isFooterNl = !!form.closest(".footer-p-2");
        var host = isFooterNl ? form.parentElement : form;
        var box = host.querySelector(".tiger-form-feedback");
        if (!box) {
            box = document.createElement("div");
            box.className = "tiger-form-feedback";
            box.setAttribute("role", "status");
            box.style.marginTop = "12px";
            box.style.padding = "10px 14px";
            box.style.borderRadius = "8px";
            box.style.fontSize = "14px";
            box.style.fontWeight = "600";
            if (isFooterNl) {
                form.insertAdjacentElement("afterend", box);
            } else {
                form.appendChild(box);
            }
        }
        box.textContent = text;
        if (isError) {
            box.style.background = "rgba(220, 38, 38, 0.12)";
            box.style.color = "#DC2626";
            box.style.border = "1px solid rgba(220, 38, 38, 0.25)";
        } else {
            box.style.background = "rgba(22, 163, 74, 0.12)";
            box.style.color = "#15803D";
            box.style.border = "1px solid rgba(22, 163, 74, 0.28)";
        }
    }

    /* Commercial Product Card Builder (Pure DOM APIs) */
    function buildEquipmentCard(item) {
        var card = document.createElement("article");
        card.className = "tiger-equip-card";

        var media = document.createElement("div");
        media.className = "tiger-equip-media";
        var img = document.createElement("img");
        img.src = item.image || "assets/images/prod-power-rack.jpg";
        img.alt = item.name || "Tiger Gym Commercial Equipment";
        img.loading = "lazy";

        var badges = document.createElement("div");
        badges.className = "tiger-equip-badges";
        var catTag = document.createElement("span");
        catTag.className = "tiger-cat-tag";
        catTag.textContent = item.category || "Commercial";

        var stockNum = Number(item.stock != null ? item.stock : 8);
        var stockTag = document.createElement("span");
        stockTag.className = "tiger-stock-tag" + (stockNum <= 4 ? " low" : "");
        stockTag.textContent = stockNum <= 0 ? "Pre-Order" : (stockNum <= 4 ? "Low Stock" : "In Stock");

        badges.append(catTag, stockTag);
        media.append(img, badges);

        var body = document.createElement("div");
        body.className = "tiger-equip-body";

        if (item.sku) {
            var sku = document.createElement("div");
            sku.className = "tiger-equip-sku";
            sku.textContent = "SKU: " + item.sku;
            body.appendChild(sku);
        }

        var h3 = document.createElement("h3");
        var link = document.createElement("a");
        link.href = "product-detail";
        link.textContent = item.name || "Commercial Gym Machine";
        h3.appendChild(link);
        body.appendChild(h3);

        if (item.desc) {
            var desc = document.createElement("p");
            desc.className = "tiger-equip-desc";
            desc.textContent = item.desc;
            body.appendChild(desc);
        }

        var price = document.createElement("div");
        price.className = "tiger-equip-price";
        price.textContent = formatKSh(item.price);
        body.appendChild(price);

        var actions = document.createElement("div");
        actions.className = "tiger-equip-actions";

        var addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "tiger-btn-quote";
        var bagIc = document.createElement("i");
        bagIc.className = "fa-solid fa-bag-shopping";
        bagIc.setAttribute("aria-hidden", "true");
        addBtn.append(bagIc, document.createTextNode(" Add to Quote"));
        addBtn.addEventListener("click", function () { addToCart(item); });

        var waBtn = document.createElement("a");
        waBtn.className = "tiger-btn-wa-card";
        var waText = "Hello Tiger Gym Equipment Supplier, I am interested in the " +
            item.name + " (" + formatKSh(item.price) + "). Please share availability and delivery details.";
        waBtn.href = "https://wa.me/" + getWhatsAppDigits() + "?text=" + encodeURIComponent(waText);
        waBtn.target = "_blank";
        waBtn.rel = "noopener noreferrer";
        waBtn.setAttribute("aria-label", "Order " + item.name + " on WhatsApp");
        var waIc = document.createElement("i");
        waIc.className = "fa-brands fa-whatsapp";
        waIc.setAttribute("aria-hidden", "true");
        waBtn.append(waIc, document.createTextNode(" WhatsApp"));

        actions.append(addBtn, waBtn);
        body.appendChild(actions);
        card.append(media, body);
        return card;
    }

    /* Homepage Featured Equipment Showcase (index.html) */
    var homeCatFilter = "All";
    function renderHomeShowcase() {
        var grid = document.getElementById("tigerHomeCatalogGrid");
        if (!grid) return;
        var all = getCatalogItems();
        var filtered = homeCatFilter === "All"
            ? all.slice(0, 6)
            : all.filter(function (i) { return i.category === homeCatFilter; });
        if (filtered.length === 0) {
            var empty = document.createElement("p");
            empty.textContent = "No equipment items in this category yet.";
            grid.replaceChildren(empty);
            return;
        }
        grid.replaceChildren.apply(grid, filtered.map(buildEquipmentCard));
    }

    function initHomeShowcase() {
        var pillsWrap = document.getElementById("tigerHomeFilterPills");
        if (pillsWrap) {
            pillsWrap.addEventListener("click", function (ev) {
                var btn = ev.target.closest(".tiger-pill-btn");
                if (!btn) return;
                homeCatFilter = btn.dataset.cat || "All";
                pillsWrap.querySelectorAll(".tiger-pill-btn").forEach(function (b) {
                    var active = b === btn;
                    b.classList.toggle("active", active);
                    b.setAttribute("aria-pressed", active ? "true" : "false");
                });
                btn.scrollIntoView({ block: "nearest", inline: "nearest" });
                renderHomeShowcase();
            });
        }
        renderHomeShowcase();
    }

    /* Full Equipment Catalog Page with Live Search, Category Filter & Price Sort (product.html) */
    var shopState = { query: "", category: "All", sort: "featured" };
    function syncLiveProductCatalog() {
        var shopSec = document.querySelector(".shop-style-one.addition");
        if (!shopSec) return;
        var grid = shopSec.querySelector(".p-slider");
        if (!grid) return;

        // Mount interactive toolbar once
        if (!shopSec.querySelector(".tiger-catalog-toolbar")) {
            var toolbar = document.createElement("div");
            toolbar.className = "tiger-catalog-toolbar";

            var searchWrap = document.createElement("search");
            searchWrap.className = "tiger-search-wrap";
            var searchIc = document.createElement("i");
            searchIc.className = "fa-solid fa-magnifying-glass";
            searchIc.setAttribute("aria-hidden", "true");
            var searchInput = document.createElement("input");
            searchInput.type = "search";
            searchInput.placeholder = "Search power rack, treadmill, dumbbell...";
            searchInput.setAttribute("aria-label", "Search equipment catalog");
            searchInput.addEventListener("input", function () {
                shopState.query = searchInput.value.trim().toLowerCase();
                renderShopGrid();
            });
            searchWrap.append(searchIc, searchInput);

            var pills = document.createElement("div");
            pills.className = "tiger-filter-pills";
            pills.setAttribute("role", "group");
            pills.setAttribute("aria-label", "Filter catalog by category");
            ["All", "Strength", "Cardio", "Free Weights", "Functional"].forEach(function (cat) {
                var b = document.createElement("button");
                b.type = "button";
                b.className = "tiger-pill-btn" + (cat === "All" ? " active" : "");
                b.dataset.cat = cat;
                b.setAttribute("aria-pressed", cat === "All" ? "true" : "false");
                b.textContent = cat === "All" ? "All" : cat;
                b.addEventListener("click", function () {
                    shopState.category = cat;
                    pills.querySelectorAll(".tiger-pill-btn").forEach(function (x) {
                        var act = x === b;
                        x.classList.toggle("active", act);
                        x.setAttribute("aria-pressed", act ? "true" : "false");
                    });
                    renderShopGrid();
                });
                pills.appendChild(b);
            });

            var sortSel = document.createElement("select");
            sortSel.className = "tiger-sort-select";
            sortSel.setAttribute("aria-label", "Sort equipment");
            [
                ["featured", "Sort: Featured"],
                ["price-asc", "Price: Low to High"],
                ["price-desc", "Price: High to Low"],
                ["name-asc", "Name: A to Z"]
            ].forEach(function (pair) {
                var opt = document.createElement("option");
                opt.value = pair[0];
                opt.textContent = pair[1];
                sortSel.appendChild(opt);
            });
            sortSel.addEventListener("change", function () {
                shopState.sort = sortSel.value;
                renderShopGrid();
            });

            toolbar.append(searchWrap, pills, sortSel);
            grid.parentElement.insertBefore(toolbar, grid);
            var oldViewToggle = shopSec.querySelector(".shop-filter .gird-list");
            if (oldViewToggle) oldViewToggle.style.display = "none";
        }

        renderShopGrid();
    }

    function renderShopGrid() {
        var shopSec = document.querySelector(".shop-style-one.addition");
        if (!shopSec) return;
        var grid = shopSec.querySelector(".p-slider");
        if (!grid) return;

        var items = getCatalogItems().filter(function (item) {
            var okCat = shopState.category === "All" || item.category === shopState.category;
            var q = shopState.query;
            var okQ = !q ||
                (item.name || "").toLowerCase().includes(q) ||
                (item.category || "").toLowerCase().includes(q) ||
                (item.sku || "").toLowerCase().includes(q) ||
                (item.desc || "").toLowerCase().includes(q);
            return okCat && okQ;
        });

        if (shopState.sort === "price-asc") {
            items = items.slice().sort(function (a, b) { return Number(a.price || 0) - Number(b.price || 0); });
        } else if (shopState.sort === "price-desc") {
            items = items.slice().sort(function (a, b) { return Number(b.price || 0) - Number(a.price || 0); });
        } else if (shopState.sort === "name-asc") {
            items = items.slice().sort(function (a, b) { return String(a.name || "").localeCompare(String(b.name || "")); });
        }

        grid.className = "tiger-equip-grid p-slider";
        if (items.length === 0) {
            var empty = document.createElement("div");
            empty.style.gridColumn = "1 / -1";
            empty.style.textAlign = "center";
            empty.style.padding = "40px 16px";
            empty.style.color = "var(--tg-muted)";
            empty.textContent = "No matching gym equipment found. Try clearing your search or category filter.";
            grid.replaceChildren(empty);
        } else {
            grid.replaceChildren.apply(grid, items.map(buildEquipmentCard));
        }

        var countLabel = shopSec.querySelector(".shop-filter > p");
        if (countLabel) {
            countLabel.textContent = "Commercial & Home Equipment Catalog (" + items.length + " Live Equipment Lines)";
        }
    }

    /* Interactive Quote Cart Page (cart.html) */
    function renderCartPage() {
        var cartSec = document.querySelector("section.gap.cart");
        if (!cartSec) return;
        var container = cartSec.querySelector(".container");
        if (!container) return;

        var cart = loadCart();
        var layout = document.createElement("div");
        layout.className = "tiger-cart-layout";

        // Left: Cart Items
        var itemsCard = document.createElement("div");
        itemsCard.className = "tiger-cart-card";
        var h3 = document.createElement("h3");
        h3.textContent = "Your Equipment Quote List (" + cart.reduce(function (s, i) { return s + (Number(i.qty) || 1); }, 0) + " items)";
        itemsCard.appendChild(h3);

        if (cart.length === 0) {
            var emptyP = document.createElement("p");
            emptyP.textContent = "Your quote list is empty. Browse our commercial & home equipment catalog or load our popular Home Gym Starter Bundle.";
            var emptyBtns = document.createElement("div");
            emptyBtns.style.display = "flex";
            emptyBtns.style.flexWrap = "wrap";
            emptyBtns.style.gap = "10px";
            emptyBtns.style.marginTop = "14px";

            var browseA = document.createElement("a");
            browseA.href = "product";
            browseA.className = "theme-btn";
            browseA.textContent = "Browse Equipment Catalog";

            var bundleBtn = document.createElement("button");
            bundleBtn.type = "button";
            bundleBtn.className = "tiger-pill-btn";
            bundleBtn.textContent = "+ Load Popular Starter Bundle";
            bundleBtn.addEventListener("click", function () {
                var cat = getCatalogItems();
                var starter = cat.slice(0, 2).map(function (p) {
                    return { id: p.id, sku: p.sku, name: p.name, price: Number(p.price || 0), image: p.image, qty: 1 };
                });
                saveCart(starter);
            });
            emptyBtns.append(browseA, bundleBtn);
            itemsCard.append(emptyP, emptyBtns);
        } else {
            cart.forEach(function (item) {
                var row = document.createElement("div");
                row.className = "tiger-cart-row";

                var im = document.createElement("img");
                im.src = item.image || "assets/images/prod-power-rack.jpg";
                im.alt = item.name;

                var info = document.createElement("div");
                var title = document.createElement("strong");
                title.style.display = "block";
                title.style.color = "var(--tg-ink)";
                title.textContent = item.name;
                var sub = document.createElement("span");
                sub.style.fontSize = "13px";
                sub.style.color = "var(--tg-muted)";
                sub.textContent = formatKSh(item.price) + " each";
                info.append(title, sub);

                var qtyBox = document.createElement("div");
                qtyBox.className = "tiger-cart-qty";
                var minus = document.createElement("button");
                minus.type = "button";
                minus.textContent = "\u2212";
                minus.setAttribute("aria-label", "Decrease quantity");
                minus.addEventListener("click", function () {
                    var next = loadCart().map(function (c) {
                        if (c.id === item.id) c.qty = Math.max(1, (Number(c.qty) || 1) - 1);
                        return c;
                    });
                    saveCart(next);
                });
                var qSpan = document.createElement("span");
                qSpan.textContent = String(item.qty || 1);
                var plus = document.createElement("button");
                plus.type = "button";
                plus.textContent = "+";
                plus.setAttribute("aria-label", "Increase quantity");
                plus.addEventListener("click", function () {
                    var next = loadCart().map(function (c) {
                        if (c.id === item.id) c.qty = (Number(c.qty) || 1) + 1;
                        return c;
                    });
                    saveCart(next);
                });
                qtyBox.append(minus, qSpan, plus);

                var rm = document.createElement("button");
                rm.type = "button";
                rm.className = "tiger-cart-rm";
                rm.setAttribute("aria-label", "Remove " + item.name);
                var rmIc = document.createElement("i");
                rmIc.className = "fa-solid fa-trash";
                rm.appendChild(rmIc);
                rm.addEventListener("click", function () {
                    saveCart(loadCart().filter(function (c) { return c.id !== item.id; }));
                });

                row.append(im, info, qtyBox, rm);
                itemsCard.appendChild(row);
            });
        }

        // Right: Summary + WhatsApp & Sales Desk Quote Submit
        var sumCard = document.createElement("div");
        sumCard.className = "tiger-cart-card";
        var sh3 = document.createElement("h3");
        sh3.textContent = "Quote Summary";

        var subtotal = cart.reduce(function (s, i) { return s + (Number(i.price || 0) * (Number(i.qty) || 1)); }, 0);
        var r1 = document.createElement("div");
        r1.className = "tiger-cart-summary-row";
        r1.innerHTML = "<span>Equipment Subtotal</span><strong>" + formatKSh(subtotal) + "</strong>";
        var r2 = document.createElement("div");
        r2.className = "tiger-cart-summary-row";
        r2.innerHTML = "<span>Nairobi Delivery &amp; Setup</span><strong>Free (Orders &gt; KSh 150k)</strong>";
        var tot = document.createElement("div");
        tot.className = "tiger-cart-summary-total";
        tot.innerHTML = "<span>Estimated Total</span><span>" + formatKSh(subtotal) + "</span>";

        // WhatsApp Full Quote button
        var waLines = cart.map(function (c) {
            return "- " + c.qty + "x " + c.name + " (" + formatKSh(c.price * c.qty) + ")";
        }).join("\n");
        var waFullMsg = "Hello Tiger Gym Equipment Supplier, please send a formal proforma invoice for:\n" +
            (waLines || "Commercial / Home Gym Equipment Quote") +
            "\nEstimated Total: " + formatKSh(subtotal);
        var waBtn = document.createElement("a");
        waBtn.href = "https://wa.me/" + getWhatsAppDigits() + "?text=" + encodeURIComponent(waFullMsg);
        waBtn.target = "_blank";
        waBtn.rel = "noopener noreferrer";
        waBtn.className = "tiger-btn-wa-card";
        waBtn.style.width = "100%";
        waBtn.style.padding = "13px 16px";
        waBtn.style.marginBottom = "16px";
        var waIc = document.createElement("i");
        waIc.className = "fa-brands fa-whatsapp";
        waBtn.append(waIc, document.createTextNode(" Send Quote List on WhatsApp"));

        // Direct Submit to Admin Quote Inquiries form
        var form = document.createElement("form");
        form.className = "tiger-cart-form";
        var formLbl = document.createElement("p");
        formLbl.style.fontWeight = "700";
        formLbl.style.fontSize = "13.5px";
        formLbl.style.margin = "4px 0 10px";
        formLbl.textContent = "Or request an official PDF Proforma Invoice:";

        var inName = document.createElement("input");
        inName.type = "text";
        inName.placeholder = "Your Name / Gym Name";
        inName.required = true;
        var inPhone = document.createElement("input");
        inPhone.type = "tel";
        inPhone.placeholder = "Phone / WhatsApp Number";
        inPhone.required = true;
        var inEmail = document.createElement("input");
        inEmail.type = "email";
        inEmail.placeholder = "Email Address";
        inEmail.required = true;
        var subBtn = document.createElement("button");
        subBtn.type = "submit";
        subBtn.className = "tiger-btn-quote";
        subBtn.style.width = "100%";
        subBtn.style.padding = "12px 16px";
        subBtn.textContent = "Submit Quote to Sales Desk";

        form.append(formLbl, inName, inPhone, inEmail, subBtn);
        form.addEventListener("submit", function (ev) {
            ev.preventDefault();
            saveInquiryToAdmin({
                name: inName.value.trim(),
                phone: inPhone.value.trim(),
                email: inEmail.value.trim(),
                subject: "Itemized Quote Cart (" + formatKSh(subtotal) + ")",
                message: waLines || "Requested formal equipment proforma invoice."
            });
            form.reset();
            showFormStatus(form, "Quote list submitted! Our Nairobi sales team will send your proforma invoice shortly.", false);
        });

        sumCard.append(sh3, r1, r2, tot, waBtn, form);
        layout.append(itemsCard, sumCard);
        container.replaceChildren(layout);
    }

    function initStorefrontAdminSync() {
        mountNavbarCartPill();
        initHomeShowcase();
        syncLiveProductCatalog();
        renderCartPage();

        // Working Footer Newsletter signup across all 44 storefront pages
        document.querySelectorAll(".footer-p-2 .footer-col form").forEach(function (nlForm) {
            nlForm.addEventListener("submit", function (e) {
                e.preventDefault();
                var emailEl = nlForm.querySelector('input[type="email"]');
                var email = emailEl ? emailEl.value.trim() : "";
                if (!email || email.indexOf("@") === -1) {
                    showFormStatus(nlForm, "Please enter a valid email address.", true);
                    return;
                }
                saveInquiryToAdmin({
                    name: "Price List Subscriber",
                    email: email,
                    phone: "Subscribed via Footer",
                    subject: "Wholesale Price List & Newsletter Signup",
                    message: "Subscribed for new equipment arrivals, wholesale price lists, and gym setup deals."
                });
                nlForm.reset();
                showFormStatus(nlForm, "Subscribed! We will send new arrivals & wholesale price lists to " + email + ".", false);
            });
        });

        // Capture Request Quote modal submissions into Admin Quote Inquiries inbox
        var quoteForm = document.querySelector("#exampleModal form");
        if (quoteForm) {
            quoteForm.addEventListener("submit", function (e) {
                e.preventDefault();
                var nameEl = quoteForm.querySelector("#exampleInputText1") || quoteForm.querySelector('input[type="text"]');
                var emailEl = quoteForm.querySelector("#exampleInputEmail1") || quoteForm.querySelector('input[type="email"]');
                var phoneEl = quoteForm.querySelector("#exampleInputPassword1") || quoteForm.querySelector('input[type="number"], input[type="tel"]');
                var typeEl = quoteForm.querySelector("select");
                var msgEl = quoteForm.querySelector("textarea");

                var name = nameEl ? nameEl.value.trim() : "";
                var email = emailEl ? emailEl.value.trim() : "";
                var phone = phoneEl ? phoneEl.value.trim() : "";
                var subject = typeEl && typeEl.value && typeEl.value !== "Select Inquiry Type"
                    ? typeEl.value
                    : "Equipment Quote Request";
                var message = msgEl ? msgEl.value.trim() : "";

                if (!name || (!email && !phone)) {
                    showFormStatus(quoteForm, "Please enter your name and an email or phone number.", true);
                    return;
                }

                saveInquiryToAdmin({
                    name: name,
                    email: email,
                    phone: phone,
                    subject: subject,
                    message: message
                });
                quoteForm.reset();
                showFormStatus(
                    quoteForm,
                    "Quote request received! Our Nairobi sales team has logged your inquiry.",
                    false
                );
            });
        }

        // Capture Contact Us form submissions into Admin Quote Inquiries inbox
        var contactForm = document.getElementById("contact-form");
        if (contactForm) {
            contactForm.addEventListener("submit", function () {
                var nameEl = contactForm.querySelector('[name="Complete_Name"]');
                var emailEl = contactForm.querySelector('[name="Email_Address"]');
                var phoneEl = contactForm.querySelector('[name="Phone_No"]');
                var msgEl = contactForm.querySelector('[name="Message"]');
                var name = nameEl ? nameEl.value.trim() : "";
                if (!name) return;
                saveInquiryToAdmin({
                    name: name,
                    email: emailEl ? emailEl.value.trim() : "",
                    phone: phoneEl ? phoneEl.value.trim() : "",
                    subject: "Contact Page Inquiry",
                    message: msgEl ? msgEl.value.trim() : ""
                });
            }, true);
        }

        // Allow Dealer Portal sign-in form on login.html to enter Admin Dashboard
        var portalLoginForm = document.querySelector(".login-register .box.login form");
        if (portalLoginForm) {
            portalLoginForm.addEventListener("submit", function (e) {
                e.preventDefault();
                var emailEl = portalLoginForm.querySelector('input[type="email"]');
                var passEl = portalLoginForm.querySelector('input[type="password"]');
                var email = emailEl ? emailEl.value.trim().toLowerCase() : "";
                var pass = passEl ? passEl.value.trim() : "";
                if (email === "danteltiger1@gmail.com" && pass === "tiger2026") {
                    try { sessionStorage.setItem(AUTH_KEY, "ok"); } catch (err) { /* ignore */ }
                    window.location.href = "admin";
                } else {
                    showFormStatus(
                        portalLoginForm,
                        "For Admin Console demo sign-in, use danteltiger1@gmail.com / tiger2026, or click Open Admin Console.",
                        true
                    );
                }
            });
        }
    }

    function mountWhatsAppFloat() {
        if (document.querySelector(".tiger-whatsapp-float")) return;
        var msg = encodeURIComponent("Hello Tiger Gym Equipment Supplier, I would like an equipment quote.");
        var a = document.createElement("a");
        a.className = "tiger-whatsapp-float";
        a.href = "https://wa.me/" + getWhatsAppDigits() + "?text=" + msg;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", "Chat with Tiger Gym Equipment Supplier on WhatsApp");
        a.title = "Chat with us on WhatsApp";
        a.innerHTML =
            '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
              '<path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.79-1.78a12.74 12.74 0 0 0 6.12 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm0 23.42h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.03 1.06 1.08-3.93-.25-.4a10.58 10.58 0 0 1-1.63-5.64c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.86-4.77 10.61-10.63 10.61zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z"/>' +
            '</svg>' +
            '<span>WhatsApp Us</span>';
        document.body.appendChild(a);
    }

    document.addEventListener("tiger-catalog-updated", function () {
        renderHomeShowcase();
        renderShopGrid();
    });

    document.addEventListener("DOMContentLoaded", function () {
        ["assets/images/logo.svg", "assets/images/logo-2.svg"].forEach(function (src) {
            var preload = new Image();
            preload.src = src;
        });
        applyTheme(getTheme());
        var buttons = document.querySelectorAll(".tiger-theme-toggle");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", toggleTheme);
        }
        initDrawers();
        initStorefrontAdminSync();
        mountWhatsAppFloat();
    });

    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            applyTheme(event.newValue === "dark" ? "dark" : "light");
        }
        if (event.key === CATALOG_KEY || event.key === "tiger-site-cms-v1") {
            renderHomeShowcase();
            renderShopGrid();
        }
        if (event.key === CART_KEY) {
            updateCartBadge();
            renderCartPage();
        }
    });
})();
