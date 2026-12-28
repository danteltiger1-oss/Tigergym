/* ==========================================================================
   TIGER GYM EQUIPMENT SUPPLIER — LIVE SITE CMS HYDRATION & VISUAL PAGE EDITOR
   Syncs Admin Website Editor changes + Visual Click-to-Edit across all 44 pages
   ========================================================================== */
(function () {
    "use strict";

    var KEYS = {
        SITE: "tiger-site-cms-v1",
        CATALOG: "tiger-catalog-v1",
        INQUIRIES: "tiger-inquiries-v1",
        ORDERS: "tiger-orders-v1",
        SETTINGS: "tiger-settings-v1",
        AUTH: "tiger-admin-session",
        THEME: "tiger-theme"
    };

    var SITE_PAGES = [
        { file: "index.html", url: "./", label: "Home (Main)" },
        { file: "about.html", url: "about", label: "About Us" },
        { file: "product.html", url: "product", label: "Equipment Catalog" },
        { file: "product-detail.html", url: "product-detail", label: "Featured Equipment" },
        { file: "services.html", url: "services", label: "Our Services" },
        { file: "service-detail.html", url: "service-detail", label: "Commercial Fit-Out" },
        { file: "our-classes.html", url: "our-classes", label: "Gym Installations" },
        { file: "our-classes-2.html", url: "our-classes-2", label: "Project Showcase" },
        { file: "class-details.html", url: "class-details", label: "Installation Details" },
        { file: "classes-schedule.html", url: "classes-schedule", label: "Delivery Schedule" },
        { file: "features-and-benefits.html", url: "features-and-benefits", label: "Why Choose Us" },
        { file: "our-team.html", url: "our-team", label: "Our Team" },
        { file: "team-detail.html", url: "team-detail", label: "Lead Specialist" },
        { file: "our-blog-1.html", url: "our-blog-1", label: "Buying Guides" },
        { file: "our-blog-2.html", url: "our-blog-2", label: "Equipment Insights" },
        { file: "blog-detail.html", url: "blog-detail", label: "Buying Guide Detail" },
        { file: "contact.html", url: "contact", label: "Contact Us" },
        { file: "cart.html", url: "cart", label: "Quote Cart" },
        { file: "checkout.html", url: "checkout", label: "Checkout" },
        { file: "login.html", url: "login", label: "Dealer Portal" },
        { file: "privacy-policy.html", url: "privacy-policy", label: "Privacy Policy" },
        { file: "index-2.html", url: "index-2", label: "Home Variant 2" },
        { file: "index-3.html", url: "index-3", label: "Home Variant 3" }
    ];

    var IMAGE_LIBRARY = [
        { path: "assets/images/banner-showroom.jpg", label: "Nairobi Showroom" },
        { path: "assets/images/hero-bg.jpg", label: "Hero Gym Floor" },
        { path: "assets/images/hero-slide-strength.jpg", label: "Strength Zone" },
        { path: "assets/images/hero-slide-dumbbells.jpg", label: "Dumbbell Zone" },
        { path: "assets/images/hero-slide-cardio.jpg", label: "Cardio Lineup" },
        { path: "assets/images/about-floor.jpg", label: "Commercial Floor" },
        { path: "assets/images/banner-cardio-zone.jpg", label: "Treadmill Fleet" },
        { path: "assets/images/banner-installation.jpg", label: "CrossFit & Turf" },
        { path: "assets/images/cat-strength.jpg", label: "Plate-Loaded Strength" },
        { path: "assets/images/cat-freeweights.jpg", label: "Free Weights & Benches" },
        { path: "assets/images/cat-functional.jpg", label: "Cable Crossovers" },
        { path: "assets/images/cat-flooring.jpg", label: "Rubber Gym Flooring" },
        { path: "assets/images/prod-power-rack.jpg", label: "Commercial Power Rack" },
        { path: "assets/images/prod-treadmill.jpg", label: "T-900 Treadmill" },
        { path: "assets/images/prod-dumbbells.jpg", label: "Hex Dumbbell Rack" },
        { path: "assets/images/prod-barbell-plates.jpg", label: "Olympic Barbell Set" },
        { path: "assets/images/prod-cable-crossover.jpg", label: "Dual Cable Crossover" },
        { path: "assets/images/prod-weight-bench.jpg", label: "FID Weight Bench" },
        { path: "assets/images/prod-spin-bike.jpg", label: "Magnetic Spin Bike" },
        { path: "assets/images/prod-rowing-machine.jpg", label: "Commercial Rower" },
        { path: "assets/images/prod-kettlebells.jpg", label: "Cast Iron Kettlebells" },
        { path: "assets/images/blog-home-gym.jpg", label: "Luxury Home Gym" },
        { path: "assets/images/blog-maintenance.jpg", label: "Equipment Servicing" },
        { path: "assets/images/team-1.jpg", label: "Daniel Ochieng" },
        { path: "assets/images/team-2.jpg", label: "Grace Wanjiku" },
        { path: "assets/images/team-3.jpg", label: "Kevin Mutua" },
        { path: "assets/images/team-4.jpg", label: "Amina Hassan" }
    ];

    function deepClone(val) {
        if (typeof structuredClone === "function") {
            return structuredClone(val);
        }
        return JSON.parse(JSON.stringify(val));
    }

    function getCurrentPageName() {
        var path = (window.location.pathname || "").replace(/\/+$/, "");
        var seg = path.split("/").pop() || "";
        if (!seg || seg.toLowerCase() === "tigergym") return "index.html";
        return seg.indexOf(".html") !== -1 ? seg : (seg + ".html");
    }

    function pageToCleanUrl(file) {
        if (!file || file === "index.html") return "./";
        return file.replace(/\.html$/i, "");
    }

    function isAdminPage() {
        return getCurrentPageName().toLowerCase() === "admin.html";
    }

    function isSignedIn() {
        try {
            return sessionStorage.getItem(KEYS.AUTH) === "ok";
        } catch (e) {
            return false;
        }
    }

    function sanitizeColor(hex) {
        return /^#[0-9a-fA-F]{6}$/.test(String(hex || "")) ? hex : "#EA580C";
    }

    function darkenHex(hex, amount) {
        var c = sanitizeColor(hex).slice(1);
        var r = Math.max(0, Math.round(parseInt(c.slice(0, 2), 16) * (1 - amount)));
        var g = Math.max(0, Math.round(parseInt(c.slice(2, 4), 16) * (1 - amount)));
        var b = Math.max(0, Math.round(parseInt(c.slice(4, 6), 16) * (1 - amount)));
        return "#" + [r, g, b].map(function (n) { return n.toString(16).padStart(2, "0"); }).join("");
    }

    function hexToRgba(hex, alpha) {
        var c = sanitizeColor(hex).slice(1);
        var r = parseInt(c.slice(0, 2), 16);
        var g = parseInt(c.slice(2, 4), 16);
        var b = parseInt(c.slice(4, 6), 16);
        return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
    }

    function loadLocalContent() {
        try {
            var raw = localStorage.getItem(KEYS.SITE);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && typeof parsed === "object") return parsed;
            }
        } catch (e) { /* storage blocked */ }
        return null;
    }

    function writeLocalContent(content) {
        try {
            localStorage.setItem(KEYS.SITE, JSON.stringify(content));
            if (Array.isArray(content.catalog)) {
                localStorage.setItem(KEYS.CATALOG, JSON.stringify(content.catalog));
            }
            if (Array.isArray(content.inquiries)) {
                localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(content.inquiries));
            }
            if (Array.isArray(content.orders)) {
                localStorage.setItem(KEYS.ORDERS, JSON.stringify(content.orders));
            }
            if (content.branding) {
                localStorage.setItem(KEYS.SETTINGS, JSON.stringify({
                    brand: content.branding.brandName || "Tiger Gym Equipment Supplier",
                    phone: content.branding.phone || "+254 769 089 673",
                    email: content.branding.email || "danteltiger1@gmail.com",
                    address: content.branding.address || "Mombasa Road Commercial Hub, Nairobi, Kenya",
                    hours: content.branding.hours || "Mon to Sat : 8:00 AM to 6:30 PM",
                    currency: "KSh"
                }));
            }
        } catch (e) { /* quota or blocked */ }
    }

    function fetchDiskContent() {
        var opts = { cache: "no-store" };
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
            opts.signal = AbortSignal.timeout(10000);
        }
        var apiUrl = isAdminPage() ? "/api/site-content?scope=admin" : "/api/site-content";
        return fetch(apiUrl, opts)
            .then(function (res) {
                if (!res.ok) throw new Error("API HTTP " + res.status);
                return res.json();
            })
            .catch(function () {
                return fetch("assets/data/site-content.json", opts)
                    .then(function (res) {
                        if (!res.ok) throw new Error("HTTP " + res.status);
                        return res.json();
                    })
                    .catch(function () { return null; });
            });
    }

    function checkServerMode() {
        var opts = { cache: "no-store" };
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
            opts.signal = AbortSignal.timeout(3000);
        }
        return fetch("/api/cms-status", opts)
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (d) { return !!(d && d.ok && (d.mode === "disk-sync" || d.mode === "cloud-blob")); })
            .catch(function () { return false; });
    }

    function saveSiteContent(content) {
        var payload = deepClone(content);
        payload.updatedAt = new Date().toISOString();
        writeLocalContent(payload);

        var opts = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        };
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
            opts.signal = AbortSignal.timeout(5000);
        }

        return fetch("/api/save-site-content", opts)
            .then(function (res) {
                if (!res.ok) throw new Error("Save API returned " + res.status);
                return res.json();
            })
            .then(function (resData) {
                if (resData && resData.savedAt) {
                    payload.updatedAt = resData.savedAt;
                    writeLocalContent(payload);
                }
                return { ok: true, savedToDisk: true, content: payload };
            })
            .catch(function () {
                return { ok: true, savedToDisk: false, content: payload };
            });
    }

    function compressImageFallback(dataUrl) {
        return new Promise(function (resolve) {
            var img = new Image();
            img.onload = function () {
                var maxW = 1280;
                var w = img.naturalWidth || maxW;
                var h = img.naturalHeight || 720;
                if (w > maxW) {
                    h = Math.round(h * (maxW / w));
                    w = maxW;
                }
                var canvas = document.createElement("canvas");
                canvas.width = w;
                canvas.height = h;
                var ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL("image/jpeg", 0.82));
            };
            img.onerror = function () { resolve(dataUrl); };
            img.src = dataUrl;
        });
    }

    function uploadImageFile(file) {
        return new Promise(function (resolve, reject) {
            if (!file) { reject(new Error("No file selected")); return; }
            var reader = new FileReader();
            reader.onload = function () {
                var dataUrl = String(reader.result || "");
                var opts = {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ filename: file.name, dataUrl: dataUrl })
                };
                if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
                    opts.signal = AbortSignal.timeout(8000);
                }
                fetch("/api/upload-image", opts)
                    .then(function (res) {
                        if (!res.ok) throw new Error("Upload API unavailable");
                        return res.json();
                    })
                    .then(function (d) {
                        if (d && d.ok && d.path) {
                            resolve({ path: d.path, savedToDisk: true });
                        } else {
                            throw new Error("Invalid upload response");
                        }
                    })
                    .catch(function () {
                        compressImageFallback(dataUrl).then(function (smallUrl) {
                            resolve({ path: smallUrl, savedToDisk: false });
                        });
                    });
            };
            reader.onerror = function () { reject(new Error("Failed to read file")); };
            reader.readAsDataURL(file);
        });
    }

    /* ======================================================================
       DETERMINISTIC STRUCTURAL SELECTOR FOR UNIVERSAL VISUAL PAGE EDITS
       ====================================================================== */
    function getElementPath(el) {
        if (!el || el.nodeType !== 1) return "";
        if (el.id && !/^owl-/.test(el.id)) {
            return "#" + el.id;
        }
        var parts = [];
        var curr = el;
        while (curr && curr.nodeType === 1 && curr !== document.body) {
            if (curr.id && !/^owl-/.test(curr.id)) {
                parts.unshift("#" + curr.id);
                break;
            }
            var tag = curr.tagName.toLowerCase();
            if (tag === "section" && curr.classList && curr.classList.length > 0) {
                var anchorCls = Array.prototype.find.call(curr.classList, function (c) {
                    return c !== "gap" && c !== "no-top" && c !== "no-bottom" && c !== "light-bg-color" && c !== "pb-0";
                });
                if (anchorCls && document.querySelectorAll("section." + anchorCls).length === 1) {
                    parts.unshift("section." + anchorCls);
                    break;
                }
            }
            var parent = curr.parentElement;
            if (!parent) break;
            var siblings = Array.prototype.filter.call(parent.children, function (c) {
                return c.tagName === curr.tagName;
            });
            var idx = siblings.indexOf(curr) + 1;
            parts.unshift(siblings.length > 1 ? (tag + ":nth-of-type(" + idx + ")") : tag);
            curr = parent;
        }
        if (parts.length && (parts[0].charAt(0) === "#" || parts[0].indexOf("section.") === 0)) {
            return parts.join(" > ");
        }
        return "body > " + parts.join(" > ");
    }

    /* ======================================================================
       APPLY GLOBAL & HOMEPAGE CMS CONTENT TO STOREFRONT DOM
       ====================================================================== */
    function setText(el, val) {
        if (el && typeof val === "string" && val.length > 0) {
            el.textContent = val;
        }
    }

    function setImg(el, src, alt) {
        if (!el || !src) return;
        el.setAttribute("src", src);
        if (alt) el.setAttribute("alt", alt);
    }

    function applyBranding(b) {
        if (!b) return;
        var rootStyle = document.documentElement.style;
        if (b.accentColor) {
            var accent = sanitizeColor(b.accentColor);
            rootStyle.setProperty("--tg-accent", accent);
            rootStyle.setProperty("--tg-accent-hover", darkenHex(accent, 0.16));
            rootStyle.setProperty("--tg-accent-soft", hexToRgba(accent, 0.1));
            rootStyle.setProperty("--tg-accent-border", hexToRgba(accent, 0.42));
            rootStyle.setProperty("--theme-color", accent);
        }

        // Custom logos
        var isDark = document.documentElement.dataset.theme === "dark";
        var customLogo = isDark ? (b.customLogoDark || b.customLogoLight) : b.customLogoLight;
        if (customLogo) {
            document.querySelectorAll(".header-logo img, .footer-logo img, .mobile-nav .res-log img").forEach(function (img) {
                img.setAttribute("src", customLogo);
            });
        }

        // Phone numbers, tel: links & WhatsApp wa.me links
        if (b.phone) {
            var telClean = b.phone.replace(/[^\d+]/g, "");
            var waDigits = b.phone.replace(/\D/g, "");
            document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
                a.setAttribute("href", "tel:" + telClean);
                var ic = a.querySelector("i");
                if (ic) {
                    a.replaceChildren(ic, document.createTextNode(" " + b.phone));
                } else {
                    a.textContent = b.phone;
                }
            });
            if (waDigits.length >= 9) {
                var waMsg = encodeURIComponent("Hello " + (b.brandName || "Tiger Gym Equipment Supplier") + ", I would like an equipment quote.");
                document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
                    a.setAttribute("href", "https://wa.me/" + waDigits + "?text=" + waMsg);
                });
            }
        }

        // Emails & mailto: links
        if (b.email) {
            document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
                a.setAttribute("href", "mailto:" + b.email);
                var ic = a.querySelector("i");
                if (ic) {
                    a.replaceChildren(ic, document.createTextNode(" " + b.email));
                } else {
                    a.textContent = b.email;
                }
            });
        }

        // Address
        if (b.address) {
            document.querySelectorAll(".footer-col i.flaticon-maps").forEach(function (ic) {
                var p = ic.parentElement && ic.parentElement.querySelector("p");
                if (p) p.textContent = b.address;
            });
            document.querySelectorAll(".contact-form-2 .info i.flaticon-maps").forEach(function (ic) {
                var p = ic.parentElement && ic.parentElement.querySelector("p");
                if (p) p.textContent = b.address;
            });
        }

        // Hours
        if (b.hours) {
            var drawerAdrs = document.querySelector(".mobile-nav.desktop-menu .adrs");
            if (drawerAdrs) drawerAdrs.textContent = "Showroom Hours: " + b.hours;
            document.querySelectorAll(".contact-form-2 .info i.flaticon-iphone").forEach(function (ic) {
                var p = ic.parentElement && ic.parentElement.querySelector("p");
                if (p) p.textContent = b.hours;
            });
        }

        // Header & footer CTA buttons
        if (b.ctaText) {
            var navCta = document.querySelector(".header-style-one .extras a.theme-btn");
            if (navCta) navCta.textContent = b.ctaText;
        }
        if (b.footerCtaText) {
            var footCta = document.querySelector(".footer-first > a.theme-btn");
            if (footCta) footCta.textContent = b.footerCtaText;
        }

        // Footer About paragraph
        if (b.footerAbout) {
            var aboutCol = document.querySelector(".footer-p-2 .footer-col > p");
            if (aboutCol) aboutCol.textContent = b.footerAbout;
        }

        // Footer Copyright line (targets dedicated copyright text without overwriting quick contact links)
        if (b.footerCopyright) {
            var rightsP = document.querySelector(".footer-p-3.rights .tiger-rights-copy")
                || document.querySelector(".footer-p-3.rights .footer-col p");
            if (rightsP) rightsP.textContent = b.footerCopyright;
        }

        // Social URLs
        if (b.socials) {
            var socialMap = [
                { sel: "i.fa-facebook-f", url: b.socials.facebook },
                { sel: "i.flaticon-twitter", url: b.socials.twitter },
                { sel: "i.flaticon-instagram", url: b.socials.instagram },
                { sel: "i.flaticon-pinterest", url: b.socials.pinterest }
            ];
            socialMap.forEach(function (item) {
                if (!item.url) return;
                document.querySelectorAll("ul.social-media " + item.sel + ", .team-social-media " + item.sel).forEach(function (ic) {
                    var a = ic.closest("a");
                    if (a) a.setAttribute("href", item.url);
                });
            });
        }
    }

    function stampCarouselIndices() {
        document.querySelectorAll(".f-slider-one .f-slider-layer").forEach(function (el, i) {
            if (!el.hasAttribute("data-cms-slide")) el.setAttribute("data-cms-slide", String(i));
        });
        document.querySelectorAll(".team-slider .team-data").forEach(function (el, i) {
            if (!el.hasAttribute("data-cms-team")) el.setAttribute("data-cms-team", String(i));
        });
        document.querySelectorAll(".client-review-slider .slider-data").forEach(function (el, i) {
            if (!el.hasAttribute("data-cms-review")) el.setAttribute("data-cms-review", String(i));
        });
    }

    function applyHomeContent(h) {
        if (!h) return;
        stampCarouselIndices();

        // Hero background
        var heroSec = document.querySelector(".featured-slider-one");
        if (heroSec && h.heroBg) {
            heroSec.style.backgroundImage = 'url("' + h.heroBg + '")';
        }

        // Hero slides (updates original + any Owl cloned items via data-cms-slide!)
        if (Array.isArray(h.slides)) {
            h.slides.forEach(function (s, idx) {
                document.querySelectorAll('[data-cms-slide="' + idx + '"]').forEach(function (layer) {
                    setText(layer.querySelector(".f-slider-one-data span"), s.eyebrow);
                    setText(layer.querySelector(".f-slider-one-data h1"), s.title);
                    setText(layer.querySelector(".f-slider-one-data p"), s.subtitle);
                    setText(layer.querySelector(".f-slider-one-data a.theme-btn"), s.cta);
                    setImg(layer.querySelector("img.gym-girl"), s.image, s.title);
                });
            });
        }

        // Services section
        if (h.servicesHeader) {
            setText(document.querySelector(".service-style-one .heading span"), h.servicesHeader.eyebrow);
            setText(document.querySelector(".service-style-one .heading h2"), h.servicesHeader.title);
        }
        if (Array.isArray(h.services)) {
            document.querySelectorAll(".service-style-one .service-data").forEach(function (card, idx) {
                var srv = h.services[idx];
                if (!srv) return;
                setText(card.querySelector("h3 a"), srv.title);
                setText(card.querySelector("p"), srv.desc);
            });
        }

        // About section
        if (h.about) {
            setText(document.querySelector(".about-style-one .about-data-right > span"), h.about.eyebrow);
            setText(document.querySelector(".about-style-one .about-data-right > h2"), h.about.title);
            setText(document.querySelector(".about-style-one .about-info > p"), h.about.body);
            setText(document.querySelector(".about-style-one .about-info h3"), h.about.founderName);
            setText(document.querySelector(".about-style-one .about-info h4"), h.about.founderRole);
            var aboutImgs = document.querySelectorAll(".about-style-one .about-data-left figure img");
            if (aboutImgs[0] && h.about.image1) setImg(aboutImgs[0], h.about.image1);
            if (aboutImgs[1] && h.about.image2) setImg(aboutImgs[1], h.about.image2);
        }

        // Stats Counters (update in place so jQuery CounterUp stays intact)
        if (Array.isArray(h.counters)) {
            document.querySelectorAll(".counter-style-one .counter-data").forEach(function (box, idx) {
                var c = h.counters[idx];
                if (!c) return;
                var countEl = box.querySelector(".count");
                if (countEl) {
                    var targetVal = String(c.value || "0");
                    var targetSuffix = String(c.suffix || "");
                    var existingSpan = countEl.querySelector(".counter");
                    if (existingSpan) {
                        if (existingSpan.dataset.cmsVal !== targetVal) {
                            existingSpan.textContent = targetVal;
                            existingSpan.dataset.cmsVal = targetVal;
                        }
                        // Update trailing suffix text node without detaching .counter span
                        var next = existingSpan.nextSibling;
                        if (next && next.nodeType === 3) {
                            next.nodeValue = targetSuffix;
                        } else {
                            countEl.appendChild(document.createTextNode(targetSuffix));
                        }
                    } else {
                        var span = document.createElement("span");
                        span.className = "counter";
                        span.textContent = targetVal;
                        span.dataset.cmsVal = targetVal;
                        countEl.replaceChildren(span, document.createTextNode(targetSuffix));
                    }
                }
                setText(box.querySelector("h6"), c.label);
                setText(box.querySelector("h4"), c.desc);
            });
        }

        // Featured Categories
        if (h.categoriesHeader) {
            setText(document.querySelector(".project-style-one .heading span"), h.categoriesHeader.eyebrow);
            setText(document.querySelector(".project-style-one .heading h2"), h.categoriesHeader.title);
        }
        if (Array.isArray(h.categories)) {
            document.querySelectorAll(".project-style-one .project-post").forEach(function (card, idx) {
                var cat = h.categories[idx];
                if (!cat) return;
                setText(card.querySelector(".project-data h4"), cat.tag);
                setText(card.querySelector(".project-data h3 a"), cat.title);
                setImg(card.querySelector("figure img"), cat.image, cat.title);
            });
        }

        // Team Specialists
        if (h.teamHeader) {
            setText(document.querySelector(".team-style-one .heading-style-2 span"), h.teamHeader.eyebrow);
            setText(document.querySelector(".team-style-one .heading-style-2 h2"), h.teamHeader.title);
        }
        if (Array.isArray(h.team)) {
            h.team.forEach(function (member, idx) {
                document.querySelectorAll('[data-cms-team="' + idx + '"]').forEach(function (card) {
                    setText(card.querySelector(".team-info h3"), member.name);
                    setText(card.querySelector(".team-info p"), member.role);
                    setImg(card.querySelector(".team-image img"), member.image, member.name);
                });
            });
        }

        // Core Features / FAQs
        if (h.featuresHeader) {
            setText(document.querySelector(".core-features .heading-style-2 span"), h.featuresHeader.eyebrow);
            setText(document.querySelector(".core-features .heading-style-2 h2"), h.featuresHeader.title);
            setImg(document.querySelector(".core-features .video figure img"), h.featuresHeader.videoThumb);
            var vidLink = document.querySelector(".core-features a.video-play-btn");
            if (vidLink && h.featuresHeader.videoUrl) vidLink.setAttribute("href", h.featuresHeader.videoUrl);
        }
        if (Array.isArray(h.faqs)) {
            document.querySelectorAll(".core-features .accordion-item").forEach(function (item, idx) {
                var faq = h.faqs[idx];
                if (!faq) return;
                var btn = item.querySelector(".accordion-button");
                if (btn) {
                    var numSpan = document.createElement("span");
                    numSpan.className = "num";
                    numSpan.textContent = "0" + (idx + 1) + ".";
                    btn.replaceChildren(numSpan, document.createTextNode(" " + faq.q));
                }
                setText(item.querySelector(".accordion-body p"), faq.a);
            });
        }

        // Promo Banner
        if (h.promo) {
            setText(document.querySelector(".renovation .jumbotron h1"), h.promo.watermark);
            setText(document.querySelector(".renovation .reno-data h2"), h.promo.title);
            setText(document.querySelector(".renovation .reno-data a.theme-btn"), h.promo.cta);
        }

        // Testimonials
        if (h.reviewsHeader) {
            setText(document.querySelector(".client-review-style-one .head-review span"), h.reviewsHeader.eyebrow);
            setText(document.querySelector(".client-review-style-one .head-review h3"), h.reviewsHeader.title);
            setImg(document.querySelector(".client-review-style-one figure img"), h.reviewsHeader.sideImage);
        }
        if (Array.isArray(h.reviews)) {
            h.reviews.forEach(function (rev, idx) {
                document.querySelectorAll('[data-cms-review="' + idx + '"]').forEach(function (card) {
                    setText(card.querySelector(":scope > p"), rev.quote);
                    setText(card.querySelector(".details h3"), rev.author);
                    setText(card.querySelector(".details p"), rev.role);
                });
            });
        }

        // Buying Guides / Blog
        if (h.blogHeader) {
            setText(document.querySelector(".blog-style-one .heading span"), h.blogHeader.eyebrow);
            setText(document.querySelector(".blog-style-one .heading h2"), h.blogHeader.title);
        }
        if (Array.isArray(h.posts)) {
            document.querySelectorAll(".blog-style-one .blog-post").forEach(function (card, idx) {
                var post = h.posts[idx];
                if (!post) return;
                setText(card.querySelector(".blog-date"), post.date);
                setText(card.querySelector(".blog-data h2 a"), post.title);
                setImg(card.querySelector(".blog-image figure img"), post.image, post.title);
                var authorEl = card.querySelector(".blog-author .details h3");
                if (authorEl && post.author) {
                    var bySpan = document.createElement("span");
                    bySpan.textContent = "by";
                    authorEl.replaceChildren(bySpan, document.createTextNode(" " + post.author));
                }
            });
        }
    }

    function applyPageEdits(pageEdits) {
        if (!pageEdits || typeof pageEdits !== "object") return;
        var page = getCurrentPageName();
        var map = pageEdits[page];
        if (!map || typeof map !== "object") return;
        Object.keys(map).forEach(function (sel) {
            try {
                var el = document.querySelector(sel);
                var patch = map[sel];
                if (!el || !patch) return;
                if (patch.type === "text" && typeof patch.value === "string") {
                    el.textContent = patch.value;
                } else if (patch.type === "img" && patch.value) {
                    el.setAttribute("src", patch.value);
                    if (patch.alt) el.setAttribute("alt", patch.alt);
                } else if (patch.type === "bg" && patch.value) {
                    el.style.backgroundImage = 'url("' + patch.value + '")';
                }
            } catch (e) { /* skip invalid selector */ }
        });
    }

    function applyCatalogIfShopPage(catalog) {
        if (!Array.isArray(catalog) || catalog.length === 0) return;
        var grid = document.querySelector(".shop-style-one.addition .p-slider");
        if (!grid) return;

        var cards = catalog.map(function (item) {
            var col = document.createElement("div");
            col.className = "col-lg-4";

            var prod = document.createElement("div");
            prod.className = "product";

            var mainData = document.createElement("div");
            mainData.className = "main-data";

            var btnHover = document.createElement("div");
            btnHover.className = "btn-hover";
            var fig = document.createElement("figure");
            var img = document.createElement("img");
            img.src = item.image || "assets/images/prod-power-rack.jpg";
            img.alt = item.name || "Commercial Gym Equipment";
            img.loading = "lazy";
            fig.appendChild(img);

            var cta1 = document.createElement("a");
            cta1.href = "cart.html";
            cta1.className = "theme-btn";
            cta1.append(document.createTextNode("Add to Quote "));
            var ic1 = document.createElement("i");
            ic1.className = "fa-solid fa-bag-shopping";
            cta1.appendChild(ic1);
            btnHover.append(fig, cta1);

            var data = document.createElement("div");
            data.className = "data";
            var ratings = document.createElement("div");
            ratings.className = "ratings";
            var star = document.createElement("i");
            star.className = "fa-solid fa-star";
            var score = document.createElement("span");
            score.textContent = "5.0";
            ratings.append(star, score);

            var h3 = document.createElement("h3");
            var link = document.createElement("a");
            link.href = "product-detail.html";
            link.textContent = item.name || "Gym Equipment";
            h3.appendChild(link);

            var priceWrap = document.createElement("div");
            priceWrap.className = "price-range";
            var priceSpan = document.createElement("span");
            priceSpan.textContent = "KSh " + Number(item.price || 0).toLocaleString("en-KE");
            priceWrap.appendChild(priceSpan);

            data.append(ratings, h3, priceWrap);
            mainData.append(btnHover, data);

            var cta2 = document.createElement("a");
            cta2.href = "cart.html";
            cta2.className = "theme-btn";
            cta2.append(document.createTextNode("Add to Quote "));
            var ic2 = document.createElement("i");
            ic2.className = "fa-solid fa-bag-shopping";
            cta2.appendChild(ic2);

            prod.append(mainData, cta2);
            col.appendChild(prod);
            return col;
        });

        grid.replaceChildren.apply(grid, cards);

        var countLabel = document.querySelector(".shop-style-one.addition .shop-filter > p");
        if (countLabel) {
            countLabel.textContent = "Commercial & Home Equipment Catalog (" + catalog.length + " Live Equipment Lines)";
        }
    }

    function applySeoAndSchema(seo, branding, catalog) {
        if (!seo) return;
        function upsertMeta(attr, key, val) {
            if (!val) return;
            var el = document.querySelector('meta[' + attr + '="' + key + '"]');
            if (!el) {
                el = document.createElement("meta");
                el.setAttribute(attr, key);
                document.head.appendChild(el);
            }
            el.setAttribute("content", val);
        }
        if (seo.siteTitle && getCurrentPageName() === "index.html") {
            document.title = seo.siteTitle;
        }
        upsertMeta("name", "description", seo.metaDescription);
        upsertMeta("name", "keywords", seo.keywords);
        upsertMeta("property", "og:title", document.title || seo.siteTitle);
        upsertMeta("property", "og:description", seo.metaDescription);
        upsertMeta("property", "og:type", "website");
        upsertMeta("property", "og:site_name", (branding && branding.brandName) || "Tiger Gym Equipment Supplier");
        if (seo.ogImage) upsertMeta("property", "og:image", seo.ogImage);
        upsertMeta("name", "twitter:card", "summary_large_image");
        upsertMeta("name", "twitter:title", document.title || seo.siteTitle);
        upsertMeta("name", "twitter:description", seo.metaDescription);

        // JSON-LD Structured Data (LocalBusiness / SportingGoodsStore)
        var ld = document.getElementById("tigerJsonLd");
        if (!ld) {
            ld = document.createElement("script");
            ld.id = "tigerJsonLd";
            ld.type = "application/ld+json";
            document.head.appendChild(ld);
        }
        var b = branding || {};
        var schemaObj = {
            "@context": "https://schema.org",
            "@type": "SportingGoodsStore",
            "name": b.brandName || "Tiger Gym Equipment Supplier",
            "description": seo.metaDescription || "",
            "url": seo.canonicalBase || window.location.origin,
            "telephone": b.phone || "+254 769 089 673",
            "email": b.email || "danteltiger1@gmail.com",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": b.address || "Mombasa Road Commercial Hub",
                "addressLocality": "Nairobi",
                "addressCountry": "KE"
            },
            "priceRange": "KSh 38,500 - KSh 3,500,000"
        };
        if (Array.isArray(catalog) && catalog.length) {
            schemaObj.makesOffer = catalog.slice(0, 9).map(function (p) {
                return {
                    "@type": "Offer",
                    "priceCurrency": "KES",
                    "price": String(p.price || 0),
                    "availability": Number(p.stock || 0) > 0 ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
                    "itemOffered": { "@type": "Product", "name": p.name, "sku": p.sku || "" }
                };
            });
        }
        ld.textContent = JSON.stringify(schemaObj);
    }

    function applyCtaBanner(cta, branding) {
        var footer = document.querySelector("footer.footer-style-one");
        if (!footer || getCurrentPageName() === "privacy-policy.html") return;
        var existing = document.getElementById("tigerGlobalCta");
        if (cta && cta.enabled === false) {
            if (existing) existing.remove();
            return;
        }
        var cfg = Object.assign({
            eyebrow: "Turnkey Commercial & Home Fit-Outs",
            headline: "Ready to Build Your Commercial or Home Gym?",
            subtext: "Get a complimentary 3D floor layout and itemized KSh quotation delivered straight to your WhatsApp or email within 2 hours.",
            primaryText: "Get Free 3D Gym Quote",
            primaryAction: "#quote-modal",
            secondaryText: "Chat on WhatsApp",
            secondaryAction: "whatsapp"
        }, cta || {});

        var sec = existing || document.createElement("section");
        sec.id = "tigerGlobalCta";
        sec.className = "tiger-cta-banner";
        sec.setAttribute("aria-label", "Request Equipment Quote Call to Action");

        var waDigits = ((branding && branding.phone) || "+254769089673").replace(/\D/g, "") || "254769089673";
        var waHref = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent("Hello " + ((branding && branding.brandName) || "Tiger Gym Equipment Supplier") + ", I would like a free gym equipment quote.");

        var container = document.createElement("div");
        container.className = "container";
        var box = document.createElement("div");
        box.className = "tiger-cta-box";

        var copy = document.createElement("div");
        copy.className = "tiger-cta-copy";
        var eb = document.createElement("span");
        eb.className = "tiger-cta-eyebrow";
        eb.textContent = cfg.eyebrow;
        var h2 = document.createElement("h2");
        h2.textContent = cfg.headline;
        var p = document.createElement("p");
        p.textContent = cfg.subtext;
        copy.append(eb, h2, p);

        var acts = document.createElement("div");
        acts.className = "tiger-cta-actions";

        var pri = document.createElement("a");
        pri.className = "tiger-cta-primary";
        if (cfg.primaryAction === "#quote-modal" && document.getElementById("exampleModal")) {
            pri.href = "#";
            pri.setAttribute("data-bs-toggle", "modal");
            pri.setAttribute("data-bs-target", "#exampleModal");
        } else {
            pri.href = cfg.primaryAction && cfg.primaryAction !== "#quote-modal" ? cfg.primaryAction : "contact";
        }
        pri.append(document.createTextNode(cfg.primaryText + " "));
        var priIc = document.createElement("i");
        priIc.className = "fa-solid fa-arrow-right";
        priIc.setAttribute("aria-hidden", "true");
        pri.appendChild(priIc);

        var secBtn = document.createElement("a");
        secBtn.className = "tiger-cta-secondary";
        if (cfg.secondaryAction === "whatsapp" || !cfg.secondaryAction) {
            secBtn.href = waHref;
            secBtn.target = "_blank";
            secBtn.rel = "noopener noreferrer";
            var waIc = document.createElement("i");
            waIc.className = "fa-brands fa-whatsapp";
            waIc.setAttribute("aria-hidden", "true");
            secBtn.append(waIc, document.createTextNode(" " + cfg.secondaryText));
        } else {
            secBtn.href = cfg.secondaryAction;
            secBtn.textContent = cfg.secondaryText;
        }

        acts.append(pri, secBtn);
        box.append(copy, acts);
        container.appendChild(box);
        sec.replaceChildren(container);

        if (!existing) {
            footer.parentElement.insertBefore(sec, footer);
        }
    }

    function applyPrivacyPolicy(privacy) {
        if (!privacy || getCurrentPageName() !== "privacy-policy.html") return;
        setText(document.getElementById("privacyHeadline"), privacy.headline);
        setText(document.getElementById("privacyEffective"), privacy.effectiveDate);
        var container = document.getElementById("tigerPrivacyContent");
        if (container && privacy.body) {
            var blocks = String(privacy.body).split(/\n\s*\n/).map(function (b) { return b.trim(); }).filter(Boolean);
            var nodes = [];
            blocks.forEach(function (blk) {
                var lines = blk.split("\n");
                if (lines.length >= 2 && /^\d+\.\s+/.test(lines[0])) {
                    var h3 = document.createElement("h3");
                    h3.textContent = lines[0];
                    var p = document.createElement("p");
                    p.textContent = lines.slice(1).join(" ");
                    nodes.push(h3, p);
                } else {
                    var pOnly = document.createElement("p");
                    pOnly.textContent = blk;
                    nodes.push(pOnly);
                }
            });
            if (nodes.length) container.replaceChildren.apply(container, nodes);
        }
    }

    function applySiteContent(content) {
        if (!content || typeof content !== "object") return;
        applyBranding(content.branding);
        applyHomeContent(content.home);
        applySeoAndSchema(content.seo, content.branding, content.catalog);
        applyCtaBanner(content.ctaBanner, content.branding);
        applyPrivacyPolicy(content.privacy);
        if (Array.isArray(content.catalog)) {
            document.dispatchEvent(new CustomEvent("tiger-catalog-updated", {
                detail: { catalog: content.catalog }
            }));
        }
        applyPageEdits(content.pageEdits);
    }

    /* ======================================================================
       LIVE VISUAL "CLICK-TO-EDIT" PAGE EDITOR (ALL 22 STOREFRONT PAGES)
       ====================================================================== */
    var currentContent = null;
    var pendingEdits = {};
    var editorActive = false;

    function injectVisualEditorStyles() {
        if (document.getElementById("tiger-ve-styles")) return;
        var st = document.createElement("style");
        st.id = "tiger-ve-styles";
        st.textContent = [
            "body.tiger-ve-active{padding-bottom:84px;}",
            "body.tiger-ve-active [data-tiger-ve='text']:hover{outline:2px dashed var(--tg-accent,#EA580C)!important;outline-offset:3px;cursor:text!important;background:rgba(15,23,42,.06)!important;border-radius:4px;}",
            "body.tiger-ve-active [data-tiger-ve='text']:focus{outline:2.5px solid var(--tg-accent,#EA580C)!important;outline-offset:3px;background:rgba(255,255,255,.95)!important;color:#0F172A!important;border-radius:4px;}",
            "body.tiger-ve-active [data-tiger-ve='img']:hover,body.tiger-ve-active [data-tiger-ve='bg']:hover{outline:3px dashed var(--tg-accent,#EA580C)!important;outline-offset:2px;cursor:pointer!important;filter:brightness(.92);}",
            ".tiger-ve-dock{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:10060;width:min(960px,95vw);background:#0F172A;color:#F8FAFC;border:1.5px solid var(--tg-accent,#EA580C);border-radius:14px;padding:10px 14px;box-shadow:0 18px 48px rgba(2,6,23,.55);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;font-family:'DM Sans',system-ui,sans-serif;font-size:13px;}",
            ".tiger-ve-dock-left,.tiger-ve-dock-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}",
            ".tiger-ve-badge{background:var(--tg-accent,#EA580C);color:#fff;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.7px;padding:4px 9px;border-radius:999px;}",
            ".tiger-ve-select{background:#1E293B;color:#F8FAFC;border:1px solid #334155;border-radius:8px;padding:6px 10px;font:inherit;font-weight:600;max-width:190px;}",
            ".tiger-ve-count{color:#94A3B8;font-weight:600;font-size:12.5px;}",
            ".tiger-ve-btn{border:1px solid #334155;background:#1E293B;color:#F8FAFC;padding:7px 12px;border-radius:8px;font:inherit;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px;line-height:1;}",
            ".tiger-ve-btn:hover{border-color:var(--tg-accent,#EA580C);color:#fff;}",
            ".tiger-ve-btn-primary{background:var(--tg-accent,#EA580C);border-color:var(--tg-accent,#EA580C);color:#fff;}",
            ".tiger-ve-btn-primary:hover{filter:brightness(.9);color:#fff;}",
            "dialog.tiger-ve-dialog{width:min(680px,94vw);border:1px solid #E2E8F0;border-radius:16px;padding:0;background:#FFFFFF;color:#0F172A;box-shadow:0 24px 60px rgba(15,23,42,.35);font-family:'DM Sans',system-ui,sans-serif;}",
            "dialog.tiger-ve-dialog::backdrop{background:rgba(15,23,42,.6);backdrop-filter:blur(4px);}",
            ".tiger-ve-dlg-head{padding:16px 20px;border-bottom:1px solid #E2E8F0;display:flex;align-items:center;justify-content:space-between;}",
            ".tiger-ve-dlg-head h3{margin:0;font-size:17px;font-weight:800;color:#0F172A;}",
            ".tiger-ve-dlg-close{width:32px;height:32px;border-radius:50%;border:1px solid #CBD5E1;background:#F1F5F9;color:#0F172A;font-size:19px;cursor:pointer;line-height:1;}",
            ".tiger-ve-dlg-body{padding:18px 20px;max-height:70vh;overflow-y:auto;}",
            ".tiger-ve-dlg-row{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;}",
            ".tiger-ve-dlg-row label{font-size:12.5px;font-weight:700;color:#334155;}",
            ".tiger-ve-dlg-row input[type='text'],.tiger-ve-dlg-row input[type='file']{padding:9px 11px;border:1.5px solid #CBD5E1;border-radius:8px;font:inherit;font-size:13.5px;background:#F8FAFC;color:#0F172A;}",
            ".tiger-ve-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:8px;margin-top:8px;}",
            ".tiger-ve-thumb{border:2px solid #E2E8F0;border-radius:8px;overflow:hidden;background:#F8FAFC;padding:0;cursor:pointer;text-align:left;transition:border-color .15s ease;}",
            ".tiger-ve-thumb:hover,.tiger-ve-thumb.selected{border-color:#EA580C;}",
            ".tiger-ve-thumb img{width:100%;height:68px;object-fit:cover;display:block;}",
            ".tiger-ve-thumb span{display:block;font-size:10.5px;font-weight:700;padding:4px 6px;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
            ".tiger-ve-dlg-foot{padding:14px 20px;border-top:1px solid #E2E8F0;display:flex;justify-content:flex-end;gap:8px;}"
        ].join("\n");
        document.head.appendChild(st);
    }

    function openImagePickerDialog(targetEl, kind) {
        var existing = document.getElementById("tigerVeImgDialog");
        if (existing) existing.remove();

        var currentSrc = kind === "bg"
            ? (targetEl.style.backgroundImage || "").replace(/^url\(["']?/, "").replace(/["']?\)$/, "")
            : (targetEl.getAttribute("src") || "");
        var currentAlt = kind === "img" ? (targetEl.getAttribute("alt") || "") : "";

        var dlg = document.createElement("dialog");
        dlg.id = "tigerVeImgDialog";
        dlg.className = "tiger-ve-dialog";

        var head = document.createElement("div");
        head.className = "tiger-ve-dlg-head";
        var h3 = document.createElement("h3");
        h3.textContent = "Change Website Image";
        var closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "tiger-ve-dlg-close";
        closeBtn.textContent = "\u00d7";
        closeBtn.setAttribute("aria-label", "Close image picker");
        closeBtn.addEventListener("click", function () { dlg.close(); });
        head.append(h3, closeBtn);

        var body = document.createElement("div");
        body.className = "tiger-ve-dlg-body";

        // Upload from PC
        var upRow = document.createElement("div");
        upRow.className = "tiger-ve-dlg-row";
        var upLbl = document.createElement("label");
        upLbl.textContent = "Upload New Photo from Your Computer";
        var upInput = document.createElement("input");
        upInput.type = "file";
        upInput.accept = "image/*";
        upRow.append(upLbl, upInput);

        // URL input
        var urlRow = document.createElement("div");
        urlRow.className = "tiger-ve-dlg-row";
        var urlLbl = document.createElement("label");
        urlLbl.textContent = "Or Image Path / URL";
        var urlInput = document.createElement("input");
        urlInput.type = "text";
        urlInput.value = currentSrc;
        urlRow.append(urlLbl, urlInput);

        // Alt text
        var altRow = document.createElement("div");
        altRow.className = "tiger-ve-dlg-row";
        var altLbl = document.createElement("label");
        altLbl.textContent = "Image Description (Alt Text)";
        var altInput = document.createElement("input");
        altInput.type = "text";
        altInput.value = currentAlt;
        altRow.append(altLbl, altInput);

        // Built-in Tiger Gym Library
        var libRow = document.createElement("div");
        libRow.className = "tiger-ve-dlg-row";
        var libLbl = document.createElement("label");
        libLbl.textContent = "Or Pick from Tiger Gym Photo Library";
        var gallery = document.createElement("div");
        gallery.className = "tiger-ve-gallery";

        IMAGE_LIBRARY.forEach(function (item) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "tiger-ve-thumb" + (item.path === currentSrc ? " selected" : "");
            var im = document.createElement("img");
            im.src = item.path;
            im.alt = item.label;
            im.loading = "lazy";
            var cap = document.createElement("span");
            cap.textContent = item.label;
            btn.append(im, cap);
            btn.addEventListener("click", function () {
                urlInput.value = item.path;
                if (!altInput.value) altInput.value = item.label;
                gallery.querySelectorAll(".selected").forEach(function (s) { s.classList.remove("selected"); });
                btn.classList.add("selected");
            });
            gallery.appendChild(btn);
        });
        libRow.append(libLbl, gallery);

        upInput.addEventListener("change", function () {
            var file = upInput.files && upInput.files[0];
            if (!file) return;
            upLbl.textContent = "Uploading " + file.name + "...";
            uploadImageFile(file).then(function (res) {
                urlInput.value = res.path;
                upLbl.textContent = res.savedToDisk
                    ? "Saved to " + res.path
                    : "Loaded locally (ready to save)";
            }).catch(function () {
                upLbl.textContent = "Upload failed — try another image";
            });
        });

        body.append(upRow, urlRow);
        if (kind === "img") body.appendChild(altRow);
        body.appendChild(libRow);

        var foot = document.createElement("div");
        foot.className = "tiger-ve-dlg-foot";
        var cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "tiger-ve-btn";
        cancelBtn.style.background = "#F1F5F9";
        cancelBtn.style.color = "#0F172A";
        cancelBtn.textContent = "Cancel";
        cancelBtn.addEventListener("click", function () { dlg.close(); });

        var applyBtn = document.createElement("button");
        applyBtn.type = "button";
        applyBtn.className = "tiger-ve-btn tiger-ve-btn-primary";
        applyBtn.textContent = "Apply Image";
        applyBtn.addEventListener("click", function () {
            var newSrc = urlInput.value.trim();
            if (!newSrc) return;
            var sel = getElementPath(targetEl);
            if (kind === "bg") {
                targetEl.style.backgroundImage = 'url("' + newSrc + '")';
                pendingEdits[sel] = { type: "bg", value: newSrc };
            } else {
                targetEl.setAttribute("src", newSrc);
                if (altInput.value.trim()) targetEl.setAttribute("alt", altInput.value.trim());
                pendingEdits[sel] = { type: "img", value: newSrc, alt: altInput.value.trim() };
            }
            updateDockCounter();
            dlg.close();
        });

        foot.append(cancelBtn, applyBtn);
        dlg.append(head, body, foot);
        document.body.appendChild(dlg);
        dlg.showModal();
    }

    function updateDockCounter() {
        var el = document.getElementById("tigerVeCount");
        if (!el) return;
        var n = Object.keys(pendingEdits).length;
        el.textContent = n === 0 ? "Click any text or photo to edit" : (n + " unsaved change" + (n === 1 ? "" : "s"));
    }

    function enableVisualEditor() {
        if (editorActive) return;
        editorActive = true;
        injectVisualEditorStyles();
        document.body.classList.add("tiger-ve-active");

        // Pause Owl Carousel autoplay while visually editing so slides never shift under cursor
        if (window.jQuery) {
            try { window.jQuery(".owl-carousel").trigger("stop.owl.autoplay"); } catch (e) { /* ignore */ }
        }

        // Mark editable text elements across the entire page (skipping navbars/modals/editor dock/dynamic catalog cards)
        var textSelectors = [
            "section h1", "section h2", "section h3", "section h4", "section h5", "section h6",
            "section p", "section a.theme-btn", "section .heading span", "section .heading-style-2 span",
            "section .about-data-right > span", "section .head-review span", "section .f-slider-one-data span",
            "section .blog-date", "section button.accordion-button", "section li",
            "footer h3", "footer p", "footer a.theme-btn"
        ].join(",");

        document.querySelectorAll(textSelectors).forEach(function (el) {
            if (el.closest(".tiger-ve-dock, .modal, .mobile-nav, .owl-item.cloned, .tiger-equip-grid, .tiger-catalog-toolbar")) return;
            if (el.children.length > 0 && !el.matches("h2, h3, a.theme-btn, button.accordion-button, p")) return;
            if (el.querySelector("a, button, input, form, img, svg, ul")) return;
            var txt = (el.textContent || "").trim();
            if (!txt) return;
            el.setAttribute("data-tiger-ve", "text");
            el.setAttribute("contenteditable", "true");
            el.setAttribute("spellcheck", "true");
            if (el.matches("button.accordion-button")) {
                el.removeAttribute("data-bs-toggle");
            }
            el.addEventListener("click", function (ev) {
                if (el.tagName === "A" || el.closest("a") || el.matches("button.accordion-button")) {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
            });
            el.addEventListener("input", function () {
                var sel = getElementPath(el);
                pendingEdits[sel] = { type: "text", value: el.textContent };
                updateDockCounter();
            });
        });

        // Mark editable images & banner backgrounds
        document.querySelectorAll("section img, footer .image-gallery img").forEach(function (img) {
            if (img.closest(".tiger-ve-dock, .modal, .owl-item.cloned")) return;
            if (img.classList.contains("light-icon") || img.classList.contains("dark-icon")) return;
            img.setAttribute("data-tiger-ve", "img");
            img.addEventListener("click", function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                openImagePickerDialog(img, "img");
            });
        });

        document.querySelectorAll(".banner-style-one .parallax").forEach(function (bg) {
            bg.setAttribute("data-tiger-ve", "bg");
            bg.addEventListener("click", function (ev) {
                ev.preventDefault();
                openImagePickerDialog(bg, "bg");
            });
        });

        // Build bottom Visual Editor Dock
        var dock = document.createElement("aside");
        dock.className = "tiger-ve-dock";
        dock.setAttribute("aria-label", "Tiger Visual Page Editor");

        var left = document.createElement("div");
        left.className = "tiger-ve-dock-left";

        var badge = document.createElement("span");
        badge.className = "tiger-ve-badge";
        badge.textContent = "Visual Editor";

        var pageSelect = document.createElement("select");
        pageSelect.className = "tiger-ve-select";
        pageSelect.setAttribute("aria-label", "Switch page to edit");
        var curPage = getCurrentPageName();
        SITE_PAGES.forEach(function (p) {
            var opt = document.createElement("option");
            opt.value = p.file;
            opt.textContent = p.label;
            if (p.file === curPage) opt.selected = true;
            pageSelect.appendChild(opt);
        });
        pageSelect.addEventListener("change", function () {
            window.location.href = pageToCleanUrl(pageSelect.value) + "?tiger_edit=1";
        });

        var countSpan = document.createElement("span");
        countSpan.id = "tigerVeCount";
        countSpan.className = "tiger-ve-count";
        countSpan.textContent = "Click any text or photo to edit";

        left.append(badge, pageSelect, countSpan);

        var right = document.createElement("div");
        right.className = "tiger-ve-dock-right";

        var saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "tiger-ve-btn tiger-ve-btn-primary";
        saveBtn.textContent = "Save & Publish";
        saveBtn.addEventListener("click", function () {
            saveBtn.textContent = "Saving...";
            var base = currentContent || loadLocalContent() || { version: 1, pageEdits: {} };
            if (!base.pageEdits || typeof base.pageEdits !== "object") base.pageEdits = {};
            if (!base.pageEdits[curPage]) base.pageEdits[curPage] = {};
            Object.keys(pendingEdits).forEach(function (k) {
                base.pageEdits[curPage][k] = pendingEdits[k];
            });
            saveSiteContent(base).then(function (res) {
                currentContent = res.content;
                pendingEdits = {};
                saveBtn.textContent = res.savedToDisk ? "Saved to Site Files!" : "Saved in Browser!";
                updateDockCounter();
                setTimeout(function () { saveBtn.textContent = "Save & Publish"; }, 2200);
            });
        });

        var resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "tiger-ve-btn";
        resetBtn.textContent = "Reset Page";
        resetBtn.addEventListener("click", function () {
            var base = currentContent || loadLocalContent() || { version: 1, pageEdits: {} };
            if (base.pageEdits && base.pageEdits[curPage]) {
                delete base.pageEdits[curPage];
            }
            saveSiteContent(base).then(function () {
                window.location.reload();
            });
        });

        var adminLink = document.createElement("a");
        adminLink.href = "admin";
        adminLink.className = "tiger-ve-btn";
        adminLink.textContent = "Admin";

        var exitBtn = document.createElement("button");
        exitBtn.type = "button";
        exitBtn.className = "tiger-ve-btn";
        exitBtn.textContent = "Exit";
        exitBtn.addEventListener("click", function () {
            var url = new URL(window.location.href);
            url.searchParams.delete("tiger_edit");
            window.location.href = url.toString();
        });

        right.append(saveBtn, resetBtn, adminLink, exitBtn);
        dock.append(left, right);
        document.body.appendChild(dock);
    }

    /* Visual Editor activates ONLY when explicitly opened via ?tiger_edit=1 from Admin */

    /* ======================================================================
       EXPOSE GLOBAL API & AUTO-BOOT ON STOREFRONT PAGES
       ====================================================================== */
    window.TigerCMS = {
        KEYS: KEYS,
        SITE_PAGES: SITE_PAGES,
        IMAGE_LIBRARY: IMAGE_LIBRARY,
        pageToCleanUrl: pageToCleanUrl,
        loadLocal: loadLocalContent,
        fetchDisk: fetchDiskContent,
        save: saveSiteContent,
        uploadImage: uploadImageFile,
        checkServerMode: checkServerMode,
        applyToPage: applySiteContent,
        deepClone: deepClone
    };

    if (!isAdminPage()) {
        // 1. Synchronous hydrate on DOMContentLoaded (BEFORE Owl Carousel & CounterUp initialize!)
        document.addEventListener("DOMContentLoaded", function () {
            var local = loadLocalContent();
            if (local) {
                currentContent = local;
                applySiteContent(local);
            } else {
                stampCarouselIndices();
            }

            // 2. Sync with persisted disk JSON (picks up changes saved from Admin or fresh deploys)
            fetchDiskContent().then(function (disk) {
                if (!disk) return;
                var localTime = local && local.updatedAt ? Date.parse(local.updatedAt) : 0;
                var diskTime = disk.updatedAt ? Date.parse(disk.updatedAt) : 0;
                if (!local || diskTime > localTime) {
                    currentContent = disk;
                    writeLocalContent(disk);
                    applySiteContent(disk);
                }
            });

            // 3. Visual Editor activates ONLY when explicitly launched from Admin (?tiger_edit=1)
            var params = new URLSearchParams(window.location.search);
            if (params.get("tiger_edit") === "1") {
                try { sessionStorage.setItem(KEYS.AUTH, "ok"); } catch (e) { /* ignore */ }
                // Wait briefly for Owl Carousel / DOM settle before tagging editable nodes
                setTimeout(enableVisualEditor, 220);
            }
        });

        // 4. Live multi-tab sync when Admin saves changes
        window.addEventListener("storage", function (ev) {
            if (ev.key === KEYS.SITE) {
                var latest = loadLocalContent();
                if (latest) {
                    currentContent = latest;
                    applySiteContent(latest);
                }
            }
        });
    }
})();
