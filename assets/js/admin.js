/* ==========================================================================
   TIGER GYM EQUIPMENT SUPPLIER — ADMIN DASHBOARD & WHOLE WEBSITE CMS CONTROLLER
   Unified persistence: localStorage + local disk sync (assets/data/site-content.json)
   ========================================================================== */
(function () {
    "use strict";

    var CMS = window.TigerCMS;
    var KEYS = CMS.KEYS;

    var DEFAULT_SITE = {
        version: 1,
        updatedAt: "2026-12-26T10:15:00Z",
        branding: {
            brandName: "Tiger Gym Equipment Supplier",
            phone: "+254 769 089 673",
            email: "danteltiger1@gmail.com",
            address: "Mombasa Road Commercial Hub, Nairobi, Kenya",
            hours: "Mon to Sat : 8:00 AM to 6:30 PM",
            ctaText: "Request Quote",
            footerCtaText: "Request Equipment Quote",
            accentColor: "#EA580C",
            customLogoLight: "",
            customLogoDark: "",
            footerAbout: "Tiger Gym Equipment Supplier is your trusted source for commercial-grade strength machines, cardio fleets, Olympic free weights, and turnkey gym installations.",
            footerCopyright: "\u00a9 2026 Tiger Gym Equipment Supplier. All rights reserved.",
            socials: { facebook: "#", twitter: "#", instagram: "#", pinterest: "#" }
        },
        home: {
            heroBg: "assets/images/banner-showroom.jpg",
            slides: [
                { eyebrow: "commercial grade", title: "TIGER GYM", subtitle: "heavy-duty strength & power racks", cta: "request quote", image: "assets/images/prod-power-rack.jpg" },
                { eyebrow: "pro cardio fleet", title: "ENDURANCE", subtitle: "ac treadmills, bikes & rowers", cta: "request quote", image: "assets/images/prod-treadmill.jpg" },
                { eyebrow: "olympic free weights", title: "IRON SERIES", subtitle: "dumbbells, barbells & bumper plates", cta: "request quote", image: "assets/images/prod-dumbbells.jpg" }
            ],
            servicesHeader: { eyebrow: "Commercial & Home Supply", title: "Equipment Solutions" },
            services: [
                { title: "Cardio & Spin Fleet", desc: "Commercial AC treadmills, magnetic spin bikes, ellipticals, and air rowers engineered for continuous club use." },
                { title: "Strength & Racks", desc: "Heavy-gauge steel power cages, plate-loaded machines, cable crossovers, Olympic bars, and hex dumbbell racks." },
                { title: "Turnkey Gym Setup", desc: "End-to-end 3D floor planning, nationwide delivery, professional installation, rubber flooring, and maintenance." }
            ],
            about: {
                eyebrow: "Welcome to Tiger Gym Equipment Supplier",
                title: "Commercial & Home Gym Equipment Built For Performance",
                body: "Whether you are launching a flagship commercial fitness club, outfitting a hotel or corporate wellness suite, or building a powerhouse home gym, Tiger Gym Equipment Supplier delivers biomechanically engineered machines built from heavy-gauge steel with nationwide delivery, assembly, and after-sales support.",
                founderName: "Daniel Ochieng",
                founderRole: "Founder & Managing Director, Tiger Gym Equipment Supplier",
                image1: "assets/images/hero-slide-strength.jpg",
                image2: "assets/images/about-floor.jpg"
            },
            counters: [
                { value: "10", suffix: "+", label: "Years Experience", desc: "Supplying commercial & home fitness facilities across Kenya." },
                { value: "90", suffix: "+", label: "Equipment Models", desc: "Heavy-duty strength, cardio, and free weight product lines in stock." },
                { value: "65", suffix: "+", label: "Gyms Outfitted", desc: "Turnkey commercial gyms, hotel suites, and home studios outfitted." },
                { value: "350", suffix: "+", label: "Satisfied Clients", desc: "Gyms, athletes, and institutional clients powered by Tiger Gym." }
            ],
            categoriesHeader: { eyebrow: "Flagship Equipment Lines", title: "Featured Categories" },
            categories: [
                { tag: "Heavy-Duty Steel", title: "Strength Machines", image: "assets/images/cat-strength.jpg" },
                { tag: "Olympic Spec", title: "Free Weights & Benches", image: "assets/images/cat-freeweights.jpg" },
                { tag: "Multi-Station", title: "Cable Crossovers", image: "assets/images/cat-functional.jpg" },
                { tag: "Commercial AC", title: "Cardio Fleet", image: "assets/images/banner-cardio-zone.jpg" },
                { tag: "Turnkey Rigs", title: "CrossFit & Turf", image: "assets/images/banner-installation.jpg" }
            ],
            teamHeader: { eyebrow: "Meet Our Equipment Specialists", title: "Installation & Sales Team" },
            team: [
                { name: "Daniel Ochieng", role: "MANAGING DIRECTOR", image: "assets/images/team-1.jpg" },
                { name: "Grace Wanjiku", role: "GYM LAYOUT DESIGNER", image: "assets/images/team-2.jpg" },
                { name: "Kevin Mutua", role: "LEAD INSTALLATION ENGINEER", image: "assets/images/team-3.jpg" },
                { name: "Amina Hassan", role: "WHOLESALE SALES MANAGER", image: "assets/images/team-4.jpg" }
            ],
            featuresHeader: {
                eyebrow: "Features and Benefits",
                title: "Why Partner With Tiger Gym",
                videoThumb: "assets/images/banner-showroom.jpg",
                videoUrl: "https://www.youtube.com/watch?v=uemObN8_dcw"
            },
            faqs: [
                { q: "Commercial-Grade 11-Gauge Steel", a: "Every unit is manufactured to commercial durability standards with reinforced welds, sealed bearings, and readily available local spare parts across Kenya." },
                { q: "Direct Factory Wholesale Pricing", a: "We source directly from audited commercial fitness factories so gym owners, hotels, and estates get transparent wholesale rates without middleman markups." },
                { q: "Nationwide Delivery & Assembly", a: "Our dedicated technical crew delivers, anchors, calibrates, and tests every machine across Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, and East Africa." },
                { q: "Warranty & Local Spare Parts", a: "Every commercial installation is backed by local warranty support, preventive servicing schedules, and stocked cables, belts, motors, and upholstery parts." }
            ],
            promo: {
                watermark: "tiger gym",
                title: "Outfitting Commercial & Home Gyms Across East Africa",
                cta: "Explore Equipment Catalog"
            },
            reviewsHeader: {
                eyebrow: "Testimonials",
                title: "Client's Reviews",
                sideImage: "assets/images/cat-strength.jpg"
            },
            reviews: [
                { quote: "Tiger Gym Equipment Supplier outfitted our entire 6,000 sq ft commercial club in Nairobi ahead of schedule. Their steel racks, pin-loaded stations, and treadmills handle heavy daily traffic effortlessly.", author: "David Mwangi", role: "Owner, Kilimani Iron Fitness" },
                { quote: "From 3D floor layout planning to delivery and calibration of our cardio line, the Tiger Gym team was responsive, transparent on pricing, and backed every machine with solid warranty coverage.", author: "Sarah Otieno", role: "Director, Westlands Wellness Hub" },
                { quote: "We ordered Olympic barbells, urethane hex dumbbells, and two commercial power racks for our residential estate gym. Build quality is rock solid and installation was spotless.", author: "Peter Njoroge", role: "Facilities Manager, Karen Estates" },
                { quote: "Best commercial gym equipment supplier in East Africa. Fair wholesale pricing, fast delivery to Mombasa, and reliable spare parts support whenever we need routine servicing.", author: "Hassan Bakari", role: "Founder, Coastal Athletic Studio" }
            ],
            blogHeader: { eyebrow: "Buyer Resources", title: "Equipment Buying Guides" },
            posts: [
                { date: "March 15, 2026", title: "How to Choose Commercial Gym Equipment for High-Traffic Clubs", author: "Tiger Equipment Team", image: "assets/images/banner-showroom.jpg" },
                { date: "March 15, 2026", title: "Complete Home Gym Blueprint: Power Rack, Bench & Free Weights", author: "Tiger Equipment Team", image: "assets/images/blog-home-gym.jpg" },
                { date: "March 15, 2026", title: "Preventive Maintenance Guide for Commercial Treadmills & Pulleys", author: "Tiger Equipment Team", image: "assets/images/blog-maintenance.jpg" }
            ]
        },
        catalog: [
            { id: "p1", sku: "TGR-PR-900", name: "Tiger Pro Commercial Power Rack", category: "Strength", price: 185000, stock: 8, image: "assets/images/prod-power-rack.jpg", desc: "11-gauge 75x75mm commercial steel squat cage with J-cups, spotter arms, and plate storage pegs." },
            { id: "p2", sku: "TGR-TM-900", name: "Tiger T-900 Commercial Treadmill", category: "Cardio", price: 245000, stock: 5, image: "assets/images/prod-treadmill.jpg", desc: "Continuous-duty 4.0 HP AC commercial treadmill with wide cushioned running deck and LED display." },
            { id: "p3", sku: "TGR-DB-50", name: "Rubber Hex Dumbbell Set & Rack", category: "Free Weights", price: 145000, stock: 12, image: "assets/images/prod-dumbbells.jpg", desc: "Complete 2.5kg to 50kg commercial rubber-coated hex dumbbell pairs with 3-tier steel rack." },
            { id: "p4", sku: "TGR-BB-150", name: "Olympic Barbell & 150kg Bumper Set", category: "Free Weights", price: 92000, stock: 15, image: "assets/images/prod-barbell-plates.jpg", desc: "Competition 20kg chrome Olympic barbell paired with 150kg calibrated rubber bumper plates." },
            { id: "p5", sku: "TGR-CC-200", name: "Dual Pulley Cable Crossover Machine", category: "Functional", price: 265000, stock: 4, image: "assets/images/prod-cable-crossover.jpg", desc: "Commercial twin-stack adjustable cable crossover with aircraft-grade cables and pull-up bridge." },
            { id: "p6", sku: "TGR-WB-350", name: "Commercial Adjustable FID Weight Bench", category: "Strength", price: 38500, stock: 18, image: "assets/images/prod-weight-bench.jpg", desc: "Heavy-duty flat, incline, and decline adjustable bench with double-stitched sweat-proof upholstery." },
            { id: "p7", sku: "TGR-SB-400", name: "Tiger S-Pro Magnetic Spin Bike", category: "Cardio", price: 64000, stock: 14, image: "assets/images/prod-spin-bike.jpg", desc: "Whisper-quiet magnetic resistance indoor cycling bike with heavy flywheel and multi-position bars." },
            { id: "p8", sku: "TGR-RW-500", name: "Commercial Air & Magnetic Rower", category: "Cardio", price: 118000, stock: 3, image: "assets/images/prod-rowing-machine.jpg", desc: "Aluminum monorail indoor ergometer rower built for high-intensity studio and commercial club use." },
            { id: "p9", sku: "TGR-KB-32", name: "Competition Cast Iron Kettlebell Set", category: "Free Weights", price: 48000, stock: 20, image: "assets/images/prod-kettlebells.jpg", desc: "Powder-coated cast iron kettlebells (8kg to 32kg) with smooth competition handles." }
        ],
        inquiries: [
            { id: "inq1", name: "David Mwangi", email: "dmwangi@kilimaniiron.co.ke", phone: "+254722114890", subject: "Commercial Gym Full Setup", message: "Looking to outfit a 4,500 sq ft commercial gym in Kilimani with 4 power racks, 6 AC treadmills, cable crossover, and 20mm rubber flooring.", status: "New", date: "2026-12-24" },
            { id: "inq2", name: "Sarah Otieno", email: "sarah@westlandswellness.co.ke", phone: "+254710884321", subject: "Strength & Cardio Machines", message: "Please share a proforma invoice for 3 Tiger T-900 Commercial Treadmills and 6 S-Pro Magnetic Spin Bikes with delivery to Westlands.", status: "Quoted", date: "2026-12-22" },
            { id: "inq3", name: "Peter Njoroge", email: "pnjoroge@karenhomes.co.ke", phone: "+254733559012", subject: "Home Gym Equipment Package", message: "Interested in the Home Gym Pro Package (Power Rack, Olympic barbell set, adjustable bench, and rubber mats) installed in Karen.", status: "In Progress", date: "2026-12-20" },
            { id: "inq4", name: "Hassan Bakari", email: "hassan@coastalathletic.co.ke", phone: "+254798442100", subject: "Wholesale & Bulk Order", message: "Requesting bulk freight quote to Mombasa for 2 full urethane hex dumbbell rack sets and 4 commercial FID weight benches.", status: "Won", date: "2026-12-18" }
        ],
        orders: [
            { id: "ORD-2601", client: "Kilimani Iron Fitness", location: "Nairobi", packageName: "Commercial Strength & Cardio Fleet (18 Units)", amount: 3450000, stage: "Installing", eta: "2026-12-28" },
            { id: "ORD-2602", client: "Westlands Executive Hotel", location: "Nairobi", packageName: "Hotel Wellness Suite (8 Units + Flooring)", amount: 1480000, stage: "In Transit", eta: "2026-12-29" },
            { id: "ORD-2603", client: "Coastal CrossFit Box", location: "Mombasa", packageName: "Rig, Kettlebells, Rowers & Sled Turf", amount: 1920000, stage: "Scheduled", eta: "2027-01-04" },
            { id: "ORD-2604", client: "Runda Private Residence", location: "Nairobi", packageName: "Home Gym Pro Package", amount: 295000, stage: "Completed", eta: "2026-12-19" }
        ],
        seo: {
            siteTitle: "Tiger Gym Equipment Supplier | Commercial & Home Fitness Equipment Kenya",
            metaDescription: "Kenya's trusted supplier of 11-gauge commercial gym equipment, AC treadmills, power racks, hex dumbbells, rubber flooring, 3D gym layouts, and nationwide installation. Call +254 769 089 673.",
            keywords: "gym equipment Kenya, commercial gym equipment Nairobi, power racks Kenya, commercial treadmill Kenya, dumbbells Nairobi, turnkey gym installation East Africa",
            ogImage: "assets/images/banner-showroom.jpg",
            canonicalBase: "https://tigergym.co.ke",
            gaId: ""
        },
        ctaBanner: {
            enabled: true,
            eyebrow: "Turnkey Commercial & Home Fit-Outs",
            headline: "Ready to Build Your Commercial or Home Gym?",
            subtext: "Get a complimentary 3D floor layout and itemized KSh quotation delivered straight to your WhatsApp or email within 2 hours.",
            primaryText: "Get Free 3D Gym Quote",
            primaryAction: "#quote-modal",
            secondaryText: "Chat on WhatsApp",
            secondaryAction: "whatsapp"
        },
        chatbot: {
            enabled: true,
            botName: "Tiger Sales Concierge",
            subtitle: "Online now \u00b7 Replies in seconds",
            welcome: "Hi there! Welcome to Tiger Gym Equipment Supplier. Are you outfitting a commercial gym, setting up a home gym, or looking for pricing on a specific machine?",
            customQa: [
                { keywords: "flooring,rubber,mat,turf,sled", answer: "We supply 15mm & 20mm commercial high-density rubber gym tiles and custom sprint sled turf with full on-site installation. Share your room size on WhatsApp for an instant KSh estimate." },
                { keywords: "payment,mpesa,m-pesa,installment,deposit,lpo,invoice", answer: "We accept M-Pesa, bank transfer, and approved corporate/institutional LPOs. Commercial fit-outs typically start with a 50% deposit and balance on delivery & installation." }
            ]
        },
        privacy: {
            headline: "Privacy Policy & Data Protection Notice",
            effectiveDate: "Effective Date: January 1, 2026 \u00b7 Aligned with the Kenya Data Protection Act, 2019",
            body: "1. Information We Collect\nWhen you request an equipment quote, submit a contact form, use our AI Equipment Assistant, subscribe to our wholesale price list, or message us on WhatsApp, Tiger Gym Equipment Supplier collects only the details you provide: your name, business or gym name, phone/WhatsApp number, email address, delivery city, and equipment requirements.\n\n2. How We Use Your Information\nWe use your contact details strictly to prepare itemized KSh proforma invoices, design 3D gym layouts, coordinate nationwide equipment delivery and installation, provide warranty and spare parts support, and send price list updates when you opt in.\n\n3. Data Sharing & Security\nWe never sell or rent customer contact data to third parties. Information is shared only with our internal sales engineers and verified freight partners where necessary to deliver and install your ordered gym equipment.\n\n4. Cookies & Local Preferences\nThis website uses lightweight browser storage solely to remember your Light/Dark display preference and keep items in your online Quote Cart while you browse. No invasive third-party ad trackers are deployed.\n\n5. Your Rights & Contact Details\nUnder the Kenya Data Protection Act (2019), you have the right to request access to, correction of, or deletion of your contact records at any time. Contact our Data Protection Desk at danteltiger1@gmail.com or call/WhatsApp +254 769 089 673 (Mombasa Road Commercial Hub, Nairobi, Kenya)."
        },
        pageEdits: {}
    };

    function mergeWithDefaults(raw) {
        var base = CMS.deepClone(DEFAULT_SITE);
        if (!raw || typeof raw !== "object") return base;
        if (raw.updatedAt) base.updatedAt = raw.updatedAt;
        if (raw.branding) {
            base.branding = Object.assign(base.branding, raw.branding);
            base.branding.socials = Object.assign({}, DEFAULT_SITE.branding.socials, raw.branding.socials || {});
        }
        if (raw.home) {
            base.home = Object.assign(base.home, raw.home);
            base.home.about = Object.assign({}, DEFAULT_SITE.home.about, raw.home.about || {});
            base.home.servicesHeader = Object.assign({}, DEFAULT_SITE.home.servicesHeader, raw.home.servicesHeader || {});
            base.home.categoriesHeader = Object.assign({}, DEFAULT_SITE.home.categoriesHeader, raw.home.categoriesHeader || {});
            base.home.teamHeader = Object.assign({}, DEFAULT_SITE.home.teamHeader, raw.home.teamHeader || {});
            base.home.featuresHeader = Object.assign({}, DEFAULT_SITE.home.featuresHeader, raw.home.featuresHeader || {});
            base.home.promo = Object.assign({}, DEFAULT_SITE.home.promo, raw.home.promo || {});
            base.home.reviewsHeader = Object.assign({}, DEFAULT_SITE.home.reviewsHeader, raw.home.reviewsHeader || {});
            base.home.blogHeader = Object.assign({}, DEFAULT_SITE.home.blogHeader, raw.home.blogHeader || {});
        }
        if (raw.seo) base.seo = Object.assign(base.seo, raw.seo);
        if (raw.ctaBanner) base.ctaBanner = Object.assign(base.ctaBanner, raw.ctaBanner);
        if (raw.chatbot) {
            base.chatbot = Object.assign(base.chatbot, raw.chatbot);
            if (Array.isArray(raw.chatbot.customQa)) base.chatbot.customQa = raw.chatbot.customQa;
        }
        if (raw.privacy) base.privacy = Object.assign(base.privacy, raw.privacy);
        if (Array.isArray(raw.catalog)) base.catalog = raw.catalog;
        if (Array.isArray(raw.inquiries)) base.inquiries = raw.inquiries;
        if (Array.isArray(raw.orders)) base.orders = raw.orders;
        if (raw.pageEdits && typeof raw.pageEdits === "object") base.pageEdits = raw.pageEdits;
        return base;
    }

    function formatKSh(num) {
        return "KSh " + Number(num || 0).toLocaleString("en-KE");
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    var state = {
        view: "overview",
        site: mergeWithDefaults(CMS.loadLocal()),
        diskSyncAvailable: false,
        searchQuery: "",
        categoryFilter: "All",
        inquiryFilter: "All",
        editingId: null
    };

    /* Toast */
    var toastTimer = null;
    function showToast(msg) {
        var el = document.getElementById("adminToast");
        if (!el) return;
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.classList.remove("show");
        }, 3000);
    }

    function persistAll(successToast) {
        return CMS.save(state.site).then(function (res) {
            state.site = mergeWithDefaults(res.content);
            if (successToast) {
                var suffix = res.savedToDisk ? " (saved to site files)" : " (saved in browser)";
                showToast(successToast + suffix);
            }
            return res;
        });
    }

    /* Theme Synchronization */
    function getTheme() {
        try {
            var t = localStorage.getItem(KEYS.THEME);
            if (t === "dark" || t === "light") return t;
        } catch (e) { /* ignore */ }
        return "light";
    }

    function applyTheme(theme) {
        var isDark = theme === "dark";
        document.documentElement.dataset.theme = theme;
        var meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", theme);

        var b = state.site.branding || {};
        var logoSrc = isDark
            ? (b.customLogoDark || b.customLogoLight || "assets/images/logo-2.svg")
            : (b.customLogoLight || "assets/images/logo.svg");
        document.querySelectorAll(".brand-logo-img").forEach(function (img) {
            img.setAttribute("src", logoSrc);
        });
        document.querySelectorAll(".theme-pill-btn").forEach(function (btn) {
            btn.setAttribute("aria-pressed", isDark ? "true" : "false");
            btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        });
    }

    function toggleTheme() {
        var next = getTheme() === "dark" ? "light" : "dark";
        try { localStorage.setItem(KEYS.THEME, next); } catch (e) { /* ignore */ }
        applyTheme(next);
    }

    /* Badges */
    function stockBadge(qty) {
        var n = Number(qty || 0);
        if (n <= 0) return '<span class="badge badge-red">Out of Stock</span>';
        if (n <= 4) return '<span class="badge badge-amber">Low Stock (' + n + ')</span>';
        return '<span class="badge badge-green">In Stock (' + n + ')</span>';
    }

    function inquiryBadge(status) {
        if (status === "New") return '<span class="badge badge-orange">New</span>';
        if (status === "Quoted") return '<span class="badge badge-blue">Quoted</span>';
        if (status === "Won") return '<span class="badge badge-green">Won</span>';
        return '<span class="badge badge-amber">' + escapeHtml(status) + '</span>';
    }

    function orderBadge(stage) {
        if (stage === "Completed") return '<span class="badge badge-green">Completed</span>';
        if (stage === "Installing") return '<span class="badge badge-orange">Installing</span>';
        if (stage === "In Transit") return '<span class="badge badge-blue">In Transit</span>';
        return '<span class="badge badge-amber">' + escapeHtml(stage) + '</span>';
    }

    /* ======================================================================
       REUSABLE IMAGE PICKER + DIRECT PC UPLOAD FIELD
       ====================================================================== */
    function mountImageField(container, initialValue, onChange, includeBlankOption) {
        if (!container) return;
        var wrap = document.createElement("div");
        wrap.className = "cms-img-picker";

        var preview = document.createElement("img");
        preview.className = "cms-img-preview";
        preview.alt = "Selected photo preview";
        preview.src = initialValue || "assets/images/banner-showroom.jpg";

        var controls = document.createElement("div");
        controls.className = "cms-img-controls";

        var row = document.createElement("div");
        row.className = "cms-img-controls-row";

        var sel = document.createElement("select");
        if (includeBlankOption) {
            var noneOpt = document.createElement("option");
            noneOpt.value = "";
            noneOpt.textContent = "Default Tiger Logo";
            sel.appendChild(noneOpt);
        }
        var customOpt = document.createElement("option");
        customOpt.value = "__custom__";
        customOpt.textContent = "Custom / Uploaded Path";
        sel.appendChild(customOpt);

        CMS.IMAGE_LIBRARY.forEach(function (item) {
            var opt = document.createElement("option");
            opt.value = item.path;
            opt.textContent = item.label;
            sel.appendChild(opt);
        });

        var uploadLbl = document.createElement("label");
        uploadLbl.className = "cms-upload-lbl";
        var upIcon = document.createElement("i");
        upIcon.className = "fa-solid fa-upload";
        var upInput = document.createElement("input");
        upInput.type = "file";
        upInput.accept = "image/*";
        uploadLbl.append(upIcon, document.createTextNode(" Upload"), upInput);

        var urlInput = document.createElement("input");
        urlInput.type = "text";
        urlInput.placeholder = "Image path or URL...";
        urlInput.value = initialValue || "";

        function syncSelection(val) {
            var clean = (val || "").trim();
            urlInput.value = clean;
            preview.src = clean || "assets/images/banner-showroom.jpg";
            var matched = Array.prototype.some.call(sel.options, function (o) { return o.value === clean; });
            sel.value = matched ? clean : "__custom__";
            onChange(clean);
        }

        // Initial match without firing onChange
        var initialClean = (initialValue || "").trim();
        var initMatch = Array.prototype.some.call(sel.options, function (o) { return o.value === initialClean; });
        sel.value = initMatch ? initialClean : "__custom__";

        sel.addEventListener("change", function () {
            if (sel.value !== "__custom__") {
                syncSelection(sel.value);
            }
        });
        urlInput.addEventListener("input", function () {
            syncSelection(urlInput.value);
        });
        upInput.addEventListener("change", function () {
            var file = upInput.files && upInput.files[0];
            if (!file) return;
            showToast("Uploading " + file.name + "...");
            CMS.uploadImage(file).then(function (res) {
                syncSelection(res.path);
                showToast(res.savedToDisk ? "Photo uploaded to " + res.path : "Photo loaded — click Save & Publish");
            }).catch(function () {
                showToast("Image upload failed");
            });
        });

        row.append(sel, uploadLbl);
        controls.append(row, urlInput);
        wrap.append(preview, controls);
        container.replaceChildren(wrap);
    }

    /* ======================================================================
       RENDER OVERVIEW, CATALOG, INQUIRIES, ORDERS, SETTINGS
       ====================================================================== */
    function renderOverview() {
        var catalog = state.site.catalog;
        var inquiries = state.site.inquiries;
        var orders = state.site.orders;

        var totalModels = catalog.length;
        var totalUnits = catalog.reduce(function (acc, p) { return acc + Number(p.stock || 0); }, 0);
        var invValue = catalog.reduce(function (acc, p) { return acc + (Number(p.price || 0) * Number(p.stock || 0)); }, 0);
        var newInquiries = inquiries.filter(function (i) { return i.status === "New"; }).length;
        var pipelineValue = orders.reduce(function (acc, o) { return acc + Number(o.amount || 0); }, 0);

        document.getElementById("kpiModels").textContent = totalModels;
        document.getElementById("kpiUnits").textContent = totalUnits + " units ready in Nairobi";
        document.getElementById("kpiValue").textContent = formatKSh(invValue);
        document.getElementById("kpiInquiries").textContent = inquiries.length;
        document.getElementById("kpiNewInquiries").textContent = newInquiries + " awaiting response";
        document.getElementById("kpiPipeline").textContent = formatKSh(pipelineValue);
        document.getElementById("kpiOrdersCount").textContent = orders.length + " active commercial fit-outs";

        var navBadge = document.getElementById("navInquiryBadge");
        if (navBadge) {
            navBadge.textContent = newInquiries;
            navBadge.hidden = newInquiries === 0;
        }

        var recentEl = document.getElementById("overviewRecentInquiries");
        recentEl.innerHTML = inquiries.slice(0, 4).map(function (inq) {
            return '<li>' +
                '<div><strong>' + escapeHtml(inq.name) + ' &mdash; ' + escapeHtml(inq.subject) + '</strong>' +
                '<small>' + escapeHtml(inq.phone) + ' &middot; ' + escapeHtml(inq.date) + '</small></div>' +
                inquiryBadge(inq.status) +
                '</li>';
        }).join("") || '<li><div><small>No inquiries yet.</small></div></li>';

        var cats = {};
        catalog.forEach(function (p) {
            cats[p.category] = (cats[p.category] || 0) + Number(p.stock || 0);
        });
        var maxCat = Math.max(1, Math.max.apply(null, Object.values(cats).concat([1])));
        var barsEl = document.getElementById("overviewCategoryBars");
        barsEl.innerHTML = Object.keys(cats).map(function (c) {
            var pct = Math.round((cats[c] / maxCat) * 100);
            return '<div class="cat-bar-row">' +
                '<div class="cat-bar-top"><span>' + escapeHtml(c) + '</span><span>' + cats[c] + ' units</span></div>' +
                '<div class="cat-bar-track"><div class="cat-bar-fill" style="--bar-pct:' + pct + '%"></div></div>' +
                '</div>';
        }).join("");
    }

    function renderCatalog() {
        var tbody = document.getElementById("catalogTableBody");
        var q = state.searchQuery.trim().toLowerCase();
        var filtered = state.site.catalog.filter(function (p) {
            var matchCat = state.categoryFilter === "All" || p.category === state.categoryFilter;
            var matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
            return matchCat && matchQ;
        });

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--ad-muted);">No matching gym equipment found.</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(function (p) {
            return '<tr>' +
                '<td><div class="prod-cell">' +
                '<img class="prod-thumb" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '" width="52" height="40" loading="lazy">' +
                '<div><span class="prod-name">' + escapeHtml(p.name) + '</span><span class="prod-sku">SKU: ' + escapeHtml(p.sku) + '</span></div>' +
                '</div></td>' +
                '<td>' + escapeHtml(p.category) + '</td>' +
                '<td class="price-cell">' + formatKSh(p.price) + '</td>' +
                '<td>' + stockBadge(p.stock) + '</td>' +
                '<td><div class="row-actions">' +
                '<button type="button" class="btn btn-outline btn-sm" data-edit-product="' + escapeHtml(p.id) + '"><i class="fa-solid fa-pen"></i> Edit</button>' +
                '<button type="button" class="btn btn-danger-soft btn-sm" data-delete-product="' + escapeHtml(p.id) + '" aria-label="Delete ' + escapeHtml(p.name) + '"><i class="fa-solid fa-trash"></i></button>' +
                '</div></td>' +
                '</tr>';
        }).join("");
    }

    function renderInquiries() {
        var tbody = document.getElementById("inquiriesTableBody");
        var filtered = state.site.inquiries.filter(function (i) {
            return state.inquiryFilter === "All" || i.status === state.inquiryFilter;
        });

        if (!filtered.length) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--ad-muted);">No inquiries in this filter.</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(function (inq) {
            return '<tr>' +
                '<td><strong>' + escapeHtml(inq.name) + '</strong><br><small style="color:var(--ad-muted)">' + escapeHtml(inq.date) + '</small></td>' +
                '<td><a href="tel:' + escapeHtml(inq.phone) + '">' + escapeHtml(inq.phone) + '</a><br><small><a href="mailto:' + escapeHtml(inq.email) + '">' + escapeHtml(inq.email) + '</a></small></td>' +
                '<td>' + escapeHtml(inq.subject) + '</td>' +
                '<td>' + inquiryBadge(inq.status) + '</td>' +
                '<td><div class="row-actions">' +
                '<button type="button" class="btn btn-outline btn-sm" data-view-inquiry="' + escapeHtml(inq.id) + '">View</button>' +
                '<select class="filter-select" data-inquiry-status="' + escapeHtml(inq.id) + '" aria-label="Status for ' + escapeHtml(inq.name) + '">' +
                ["New", "Quoted", "In Progress", "Won"].map(function (s) {
                    return '<option value="' + s + '"' + (inq.status === s ? " selected" : "") + '>' + s + '</option>';
                }).join("") +
                '</select>' +
                '<button type="button" class="btn btn-danger-soft btn-sm" data-delete-inquiry="' + escapeHtml(inq.id) + '" aria-label="Delete inquiry"><i class="fa-solid fa-trash"></i></button>' +
                '</div></td>' +
                '</tr>';
        }).join("");
    }

    function renderOrders() {
        var tbody = document.getElementById("ordersTableBody");
        tbody.innerHTML = state.site.orders.map(function (ord) {
            return '<tr>' +
                '<td><strong>' + escapeHtml(ord.id) + '</strong></td>' +
                '<td><strong>' + escapeHtml(ord.client) + '</strong><br><small style="color:var(--ad-muted)">' + escapeHtml(ord.location) + '</small></td>' +
                '<td>' + escapeHtml(ord.packageName) + '</td>' +
                '<td class="price-cell">' + formatKSh(ord.amount) + '</td>' +
                '<td>' + orderBadge(ord.stage) + '</td>' +
                '<td>' + escapeHtml(ord.eta) + '</td>' +
                '<td><select class="filter-select" data-order-stage="' + escapeHtml(ord.id) + '" aria-label="Delivery stage for ' + escapeHtml(ord.client) + '">' +
                ["Scheduled", "In Transit", "Installing", "Completed"].map(function (st) {
                    return '<option value="' + st + '"' + (ord.stage === st ? " selected" : "") + '>' + st + '</option>';
                }).join("") +
                '</select></td>' +
                '</tr>';
        }).join("");
    }

    function renderSettings() {
        var b = state.site.branding;
        document.getElementById("setBrand").value = b.brandName || "";
        document.getElementById("setPhone").value = b.phone || "";
        document.getElementById("setEmail").value = b.email || "";
        document.getElementById("setAddress").value = b.address || "";
        document.getElementById("setHours").value = b.hours || "";
    }

    /* ======================================================================
       RENDER FULL WEBSITE CMS EDITOR (ALL 9 SECTIONS)
       ====================================================================== */
    function makeField(labelText, value, onInput, isTextarea) {
        var grp = document.createElement("div");
        grp.className = "form-group";
        var lbl = document.createElement("label");
        lbl.textContent = labelText;
        var inp = document.createElement(isTextarea ? "textarea" : "input");
        if (!isTextarea) inp.type = "text";
        else inp.rows = 2;
        inp.value = value || "";
        inp.addEventListener("input", function () { onInput(inp.value); });
        grp.append(lbl, inp);
        return grp;
    }

    function renderWebsiteEditor() {
        var b = state.site.branding;
        var h = state.site.home;

        // Visual editor page dropdown
        var picker = document.getElementById("vePagePicker");
        if (picker && picker.options.length === 0) {
            CMS.SITE_PAGES.forEach(function (p) {
                var opt = document.createElement("option");
                opt.value = p.url || CMS.pageToCleanUrl(p.file);
                opt.textContent = p.label + " (/" + (p.url === "./" ? "" : p.url) + ")";
                picker.appendChild(opt);
            });
        }

        // Sync status badge
        var syncPill = document.getElementById("cmsSyncStatus");
        if (syncPill) {
            var isCloud = window.location.hostname !== "127.0.0.1" && window.location.hostname !== "localhost";
            syncPill.classList.toggle("browser-only", !state.diskSyncAvailable);
            syncPill.innerHTML = state.diskSyncAvailable
                ? ('<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ' + (isCloud ? "Cloud Sync Active (Vercel Blob)" : "Local File Sync Active"))
                : '<i class="fa-solid fa-hard-drive" aria-hidden="true"></i> Browser Storage Mode (Export JSON to Deploy)';
        }

        // 1. Branding & Contact
        document.getElementById("cmsBrandName").value = b.brandName || "";
        document.getElementById("cmsAccentPicker").value = b.accentColor || "#EA580C";
        document.getElementById("cmsAccentHex").value = b.accentColor || "#EA580C";
        document.getElementById("cmsPhone").value = b.phone || "";
        document.getElementById("cmsEmail").value = b.email || "";
        document.getElementById("cmsAddress").value = b.address || "";
        document.getElementById("cmsHours").value = b.hours || "";
        document.getElementById("cmsCtaText").value = b.ctaText || "";
        document.getElementById("cmsFooterCtaText").value = b.footerCtaText || "";
        document.getElementById("cmsFooterAbout").value = b.footerAbout || "";
        document.getElementById("cmsFooterCopyright").value = b.footerCopyright || "";
        document.getElementById("cmsSocFb").value = (b.socials && b.socials.facebook) || "#";
        document.getElementById("cmsSocTw").value = (b.socials && b.socials.twitter) || "#";
        document.getElementById("cmsSocIg").value = (b.socials && b.socials.instagram) || "#";
        document.getElementById("cmsSocPin").value = (b.socials && b.socials.pinterest) || "#";

        mountImageField(document.getElementById("cmsLogoLightSlot"), b.customLogoLight || "", function (v) {
            state.site.branding.customLogoLight = v;
        }, true);
        mountImageField(document.getElementById("cmsLogoDarkSlot"), b.customLogoDark || "", function (v) {
            state.site.branding.customLogoDark = v;
        }, true);

        // 2. Hero Slider
        mountImageField(document.getElementById("cmsHeroBgSlot"), h.heroBg, function (v) {
            state.site.home.heroBg = v;
        }, false);

        var slidesEl = document.getElementById("cmsHeroSlidesEditor");
        slidesEl.replaceChildren.apply(slidesEl, h.slides.map(function (s, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Hero Slide " + (idx + 1);
            var imgSlot = document.createElement("div");
            var imgGrp = document.createElement("div");
            imgGrp.className = "form-group";
            var imgLbl = document.createElement("label");
            imgLbl.textContent = "Slide Equipment Photo";
            imgGrp.append(imgLbl, imgSlot);
            mountImageField(imgSlot, s.image, function (v) { s.image = v; }, false);
            card.append(
                t,
                makeField("Eyebrow Label", s.eyebrow, function (v) { s.eyebrow = v; }),
                makeField("Main Headline (H1)", s.title, function (v) { s.title = v; }),
                makeField("Subtitle", s.subtitle, function (v) { s.subtitle = v; }),
                makeField("Button Label", s.cta, function (v) { s.cta = v; }),
                imgGrp
            );
            return card;
        }));

        // 3. Services & About
        document.getElementById("cmsSrvEyebrow").value = h.servicesHeader.eyebrow || "";
        document.getElementById("cmsSrvTitle").value = h.servicesHeader.title || "";
        var srvEl = document.getElementById("cmsServicesEditor");
        srvEl.replaceChildren.apply(srvEl, h.services.map(function (srv, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Service Card " + (idx + 1);
            card.append(
                t,
                makeField("Title", srv.title, function (v) { srv.title = v; }),
                makeField("Description", srv.desc, function (v) { srv.desc = v; }, true)
            );
            return card;
        }));

        document.getElementById("cmsAboutEyebrow").value = h.about.eyebrow || "";
        document.getElementById("cmsAboutTitle").value = h.about.title || "";
        document.getElementById("cmsAboutBody").value = h.about.body || "";
        document.getElementById("cmsFounderName").value = h.about.founderName || "";
        document.getElementById("cmsFounderRole").value = h.about.founderRole || "";
        mountImageField(document.getElementById("cmsAboutImg1Slot"), h.about.image1, function (v) { h.about.image1 = v; }, false);
        mountImageField(document.getElementById("cmsAboutImg2Slot"), h.about.image2, function (v) { h.about.image2 = v; }, false);

        // 4. Stats Counters
        var cntEl = document.getElementById("cmsCountersEditor");
        cntEl.replaceChildren.apply(cntEl, h.counters.map(function (c, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Stat Counter " + (idx + 1);
            card.append(
                t,
                makeField("Number (e.g. 350)", c.value, function (v) { c.value = v; }),
                makeField("Suffix (e.g. + or %)", c.suffix, function (v) { c.suffix = v; }),
                makeField("Label (e.g. Satisfied Clients)", c.label, function (v) { c.label = v; }),
                makeField("Short Description", c.desc, function (v) { c.desc = v; }, true)
            );
            return card;
        }));

        // 5. Featured Categories
        document.getElementById("cmsCatEyebrow").value = h.categoriesHeader.eyebrow || "";
        document.getElementById("cmsCatTitle").value = h.categoriesHeader.title || "";
        var catEl = document.getElementById("cmsCategoriesEditor");
        catEl.replaceChildren.apply(catEl, h.categories.map(function (cat, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Category Card " + (idx + 1);
            var imgSlot = document.createElement("div");
            var imgGrp = document.createElement("div");
            imgGrp.className = "form-group";
            var imgLbl = document.createElement("label");
            imgLbl.textContent = "Category Photo";
            imgGrp.append(imgLbl, imgSlot);
            mountImageField(imgSlot, cat.image, function (v) { cat.image = v; }, false);
            card.append(
                t,
                makeField("Small Tag", cat.tag, function (v) { cat.tag = v; }),
                makeField("Category Title", cat.title, function (v) { cat.title = v; }),
                imgGrp
            );
            return card;
        }));

        // 6. Team Specialists
        document.getElementById("cmsTeamEyebrow").value = h.teamHeader.eyebrow || "";
        document.getElementById("cmsTeamTitle").value = h.teamHeader.title || "";
        var teamEl = document.getElementById("cmsTeamEditor");
        teamEl.replaceChildren.apply(teamEl, h.team.map(function (m, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Team Member " + (idx + 1);
            var imgSlot = document.createElement("div");
            var imgGrp = document.createElement("div");
            imgGrp.className = "form-group";
            var imgLbl = document.createElement("label");
            imgLbl.textContent = "Portrait Photo";
            imgGrp.append(imgLbl, imgSlot);
            mountImageField(imgSlot, m.image, function (v) { m.image = v; }, false);
            card.append(
                t,
                makeField("Full Name", m.name, function (v) { m.name = v; }),
                makeField("Role / Title", m.role, function (v) { m.role = v; }),
                imgGrp
            );
            return card;
        }));

        // 7. FAQs, Promo & Testimonials
        document.getElementById("cmsFeatEyebrow").value = h.featuresHeader.eyebrow || "";
        document.getElementById("cmsFeatTitle").value = h.featuresHeader.title || "";
        document.getElementById("cmsFeatVideoUrl").value = h.featuresHeader.videoUrl || "";
        mountImageField(document.getElementById("cmsFeatVideoThumbSlot"), h.featuresHeader.videoThumb, function (v) {
            h.featuresHeader.videoThumb = v;
        }, false);

        var faqsEl = document.getElementById("cmsFaqsEditor");
        faqsEl.replaceChildren.apply(faqsEl, h.faqs.map(function (f, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "FAQ Item 0" + (idx + 1);
            card.append(
                t,
                makeField("Question / Feature Title", f.q, function (v) { f.q = v; }),
                makeField("Answer", f.a, function (v) { f.a = v; }, true)
            );
            return card;
        }));

        document.getElementById("cmsPromoWatermark").value = h.promo.watermark || "";
        document.getElementById("cmsPromoTitle").value = h.promo.title || "";
        document.getElementById("cmsPromoCta").value = h.promo.cta || "";

        document.getElementById("cmsRevEyebrow").value = h.reviewsHeader.eyebrow || "";
        document.getElementById("cmsRevTitle").value = h.reviewsHeader.title || "";
        mountImageField(document.getElementById("cmsRevSideImgSlot"), h.reviewsHeader.sideImage, function (v) {
            h.reviewsHeader.sideImage = v;
        }, false);

        var revEl = document.getElementById("cmsReviewsEditor");
        revEl.replaceChildren.apply(revEl, h.reviews.map(function (r, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Client Review " + (idx + 1);
            card.append(
                t,
                makeField("Testimonial Quote", r.quote, function (v) { r.quote = v; }, true),
                makeField("Client Name", r.author, function (v) { r.author = v; }),
                makeField("Company / Facility Role", r.role, function (v) { r.role = v; })
            );
            return card;
        }));

        // 8. Buying Guides
        document.getElementById("cmsBlogEyebrow").value = h.blogHeader.eyebrow || "";
        document.getElementById("cmsBlogTitle").value = h.blogHeader.title || "";
        var postsEl = document.getElementById("cmsPostsEditor");
        postsEl.replaceChildren.apply(postsEl, h.posts.map(function (p, idx) {
            var card = document.createElement("div");
            card.className = "cms-repeat-card";
            var t = document.createElement("p");
            t.className = "cms-repeat-card-title";
            t.textContent = "Guide Article " + (idx + 1);
            var imgSlot = document.createElement("div");
            var imgGrp = document.createElement("div");
            imgGrp.className = "form-group";
            var imgLbl = document.createElement("label");
            imgLbl.textContent = "Cover Photo";
            imgGrp.append(imgLbl, imgSlot);
            mountImageField(imgSlot, p.image, function (v) { p.image = v; }, false);
            card.append(
                t,
                makeField("Date", p.date, function (v) { p.date = v; }),
                makeField("Article Headline", p.title, function (v) { p.title = v; }),
                makeField("Author", p.author, function (v) { p.author = v; }),
                imgGrp
            );
            return card;
        }));

        // 9. Visual Inline Page Edits list
        renderPageEditsList();

        // 10. Conversion CTA Banner (Quick Edit Tab)
        var cta = state.site.ctaBanner || DEFAULT_SITE.ctaBanner;
        document.getElementById("cmsCtaEnabled").checked = cta.enabled !== false;
        document.getElementById("cmsCtaEyebrow").value = cta.eyebrow || "";
        document.getElementById("cmsCtaHeadline").value = cta.headline || "";
        document.getElementById("cmsCtaSubtext").value = cta.subtext || "";
        document.getElementById("cmsCtaPrimaryText").value = cta.primaryText || "";
        document.getElementById("cmsCtaPrimaryAction").value = cta.primaryAction || "#quote-modal";
        document.getElementById("cmsCtaSecondaryText").value = cta.secondaryText || "";
        document.getElementById("cmsCtaSecondaryAction").value = cta.secondaryAction || "whatsapp";

        // 11. SEO Manager & Privacy Policy Tab
        var seo = state.site.seo || DEFAULT_SITE.seo;
        document.getElementById("cmsSeoTitle").value = seo.siteTitle || "";
        document.getElementById("cmsSeoDesc").value = seo.metaDescription || "";
        document.getElementById("cmsSeoKeywords").value = seo.keywords || "";
        document.getElementById("cmsSeoCanonical").value = seo.canonicalBase || "";
        document.getElementById("cmsSeoGaId").value = seo.gaId || "";
        mountImageField(document.getElementById("cmsSeoOgSlot"), seo.ogImage || "assets/images/banner-showroom.jpg", function (v) {
            state.site.seo.ogImage = v;
        }, false);
        updateSeoPreview();

        var priv = state.site.privacy || DEFAULT_SITE.privacy;
        document.getElementById("cmsPrivHeadline").value = priv.headline || "";
        document.getElementById("cmsPrivDate").value = priv.effectiveDate || "";
        document.getElementById("cmsPrivBody").value = priv.body || "";

        // 12. AI Chatbot Settings & Custom Q&A Tab
        var bot = state.site.chatbot || DEFAULT_SITE.chatbot;
        document.getElementById("cmsBotEnabled").checked = bot.enabled !== false;
        document.getElementById("cmsBotName").value = bot.botName || "";
        document.getElementById("cmsBotSubtitle").value = bot.subtitle || "";
        document.getElementById("cmsBotWelcome").value = bot.welcome || "";
        renderChatbotQaList();
    }

    function updateSeoPreview() {
        var t = (document.getElementById("cmsSeoTitle").value || "").trim();
        var d = (document.getElementById("cmsSeoDesc").value || "").trim();
        var u = (document.getElementById("cmsSeoCanonical").value || "https://tigergym.co.ke").trim();
        document.getElementById("seoPrevTitle").textContent = t || "Tiger Gym Equipment Supplier";
        document.getElementById("seoPrevDesc").textContent = d || "Commercial & home gym equipment in Kenya.";
        document.getElementById("seoPrevUrl").textContent = u;
        document.getElementById("seoTitleCount").textContent = "(" + t.length + " / 65 chars ideal)";
        document.getElementById("seoDescCount").textContent = "(" + d.length + " / 160 chars ideal)";
    }

    function renderChatbotQaList() {
        var listEl = document.getElementById("cmsBotQaList");
        if (!listEl) return;
        var rules = (state.site.chatbot && Array.isArray(state.site.chatbot.customQa)) ? state.site.chatbot.customQa : [];
        if (!rules.length) {
            listEl.innerHTML = '<p style="font-size:13px;color:var(--ad-muted);">No custom Q&amp;A rules yet. Click "+ Add Custom Q&amp;A Rule" above to train your AI Chatbot on specific topics.</p>';
            return;
        }
        listEl.replaceChildren.apply(listEl, rules.map(function (rule, idx) {
            var card = document.createElement("div");
            card.className = "qa-rule-card";

            var head = document.createElement("div");
            head.className = "qa-rule-head";
            var st = document.createElement("strong");
            st.textContent = "Custom Q&A Rule #" + (idx + 1);
            var del = document.createElement("button");
            del.type = "button";
            del.className = "btn btn-danger-soft btn-sm";
            del.textContent = "Delete";
            del.addEventListener("click", function () {
                state.site.chatbot.customQa.splice(idx, 1);
                renderChatbotQaList();
            });
            head.append(st, del);

            card.append(
                head,
                makeField("Trigger Keywords (comma-separated, e.g. mpesa, payment, deposit)", rule.keywords, function (v) { rule.keywords = v; }),
                makeField("AI Assistant Answer", rule.answer, function (v) { rule.answer = v; }, true)
            );
            return card;
        }));
    }

    function renderPageEditsList() {
        var ul = document.getElementById("cmsPageEditsList");
        if (!ul) return;
        var pe = state.site.pageEdits || {};
        var pages = Object.keys(pe).filter(function (k) {
            return pe[k] && Object.keys(pe[k]).length > 0;
        });

        if (!pages.length) {
            ul.innerHTML = '<li><div><strong>No direct visual page edits yet</strong><small>Click "Edit Page Visually" above to click and edit any text or photo on any of the 22 website pages.</small></div></li>';
            return;
        }

        ul.innerHTML = pages.map(function (pg) {
            var count = Object.keys(pe[pg]).length;
            return '<li>' +
                '<div><strong>' + escapeHtml(pg.replace(/\.html$/i, '')) + '</strong><small>' + count + ' custom inline edit' + (count === 1 ? '' : 's') + ' saved</small></div>' +
                '<div class="row-actions">' +
                '<a href="' + escapeHtml(CMS.pageToCleanUrl(pg)) + '?tiger_edit=1" class="btn btn-outline btn-sm">Edit Visually</a>' +
                '<button type="button" class="btn btn-danger-soft btn-sm" data-clear-page-edit="' + escapeHtml(pg) + '">Clear</button>' +
                '</div>' +
                '</li>';
        }).join("");
    }

    function collectWebsiteEditorInputs() {
        var b = state.site.branding;
        var h = state.site.home;

        b.brandName = document.getElementById("cmsBrandName").value.trim() || b.brandName;
        var hex = document.getElementById("cmsAccentHex").value.trim();
        b.accentColor = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#EA580C";
        b.phone = document.getElementById("cmsPhone").value.trim() || b.phone;
        b.email = document.getElementById("cmsEmail").value.trim() || b.email;
        b.address = document.getElementById("cmsAddress").value.trim() || b.address;
        b.hours = document.getElementById("cmsHours").value.trim() || b.hours;
        b.ctaText = document.getElementById("cmsCtaText").value.trim() || b.ctaText;
        b.footerCtaText = document.getElementById("cmsFooterCtaText").value.trim() || b.footerCtaText;
        b.footerAbout = document.getElementById("cmsFooterAbout").value.trim();
        b.footerCopyright = document.getElementById("cmsFooterCopyright").value.trim();
        b.socials = {
            facebook: document.getElementById("cmsSocFb").value.trim() || "#",
            twitter: document.getElementById("cmsSocTw").value.trim() || "#",
            instagram: document.getElementById("cmsSocIg").value.trim() || "#",
            pinterest: document.getElementById("cmsSocPin").value.trim() || "#"
        };

        h.servicesHeader.eyebrow = document.getElementById("cmsSrvEyebrow").value.trim();
        h.servicesHeader.title = document.getElementById("cmsSrvTitle").value.trim();
        h.about.eyebrow = document.getElementById("cmsAboutEyebrow").value.trim();
        h.about.title = document.getElementById("cmsAboutTitle").value.trim();
        h.about.body = document.getElementById("cmsAboutBody").value.trim();
        h.about.founderName = document.getElementById("cmsFounderName").value.trim();
        h.about.founderRole = document.getElementById("cmsFounderRole").value.trim();
        h.categoriesHeader.eyebrow = document.getElementById("cmsCatEyebrow").value.trim();
        h.categoriesHeader.title = document.getElementById("cmsCatTitle").value.trim();
        h.teamHeader.eyebrow = document.getElementById("cmsTeamEyebrow").value.trim();
        h.teamHeader.title = document.getElementById("cmsTeamTitle").value.trim();
        h.featuresHeader.eyebrow = document.getElementById("cmsFeatEyebrow").value.trim();
        h.featuresHeader.title = document.getElementById("cmsFeatTitle").value.trim();
        h.featuresHeader.videoUrl = document.getElementById("cmsFeatVideoUrl").value.trim();
        h.promo.watermark = document.getElementById("cmsPromoWatermark").value.trim();
        h.promo.title = document.getElementById("cmsPromoTitle").value.trim();
        h.promo.cta = document.getElementById("cmsPromoCta").value.trim();
        h.reviewsHeader.eyebrow = document.getElementById("cmsRevEyebrow").value.trim();
        h.reviewsHeader.title = document.getElementById("cmsRevTitle").value.trim();
        h.blogHeader.eyebrow = document.getElementById("cmsBlogEyebrow").value.trim();
        h.blogHeader.title = document.getElementById("cmsBlogTitle").value.trim();

        // CTA Banner
        state.site.ctaBanner = {
            enabled: document.getElementById("cmsCtaEnabled").checked,
            eyebrow: document.getElementById("cmsCtaEyebrow").value.trim(),
            headline: document.getElementById("cmsCtaHeadline").value.trim(),
            subtext: document.getElementById("cmsCtaSubtext").value.trim(),
            primaryText: document.getElementById("cmsCtaPrimaryText").value.trim(),
            primaryAction: document.getElementById("cmsCtaPrimaryAction").value,
            secondaryText: document.getElementById("cmsCtaSecondaryText").value.trim(),
            secondaryAction: document.getElementById("cmsCtaSecondaryAction").value
        };

        // SEO & Privacy Policy
        state.site.seo = Object.assign(state.site.seo || {}, {
            siteTitle: document.getElementById("cmsSeoTitle").value.trim(),
            metaDescription: document.getElementById("cmsSeoDesc").value.trim(),
            keywords: document.getElementById("cmsSeoKeywords").value.trim(),
            canonicalBase: document.getElementById("cmsSeoCanonical").value.trim(),
            gaId: document.getElementById("cmsSeoGaId").value.trim()
        });
        state.site.privacy = {
            headline: document.getElementById("cmsPrivHeadline").value.trim(),
            effectiveDate: document.getElementById("cmsPrivDate").value.trim(),
            body: document.getElementById("cmsPrivBody").value.trim()
        };

        // AI Chatbot
        state.site.chatbot = Object.assign(state.site.chatbot || {}, {
            enabled: document.getElementById("cmsBotEnabled").checked,
            botName: document.getElementById("cmsBotName").value.trim(),
            subtitle: document.getElementById("cmsBotSubtitle").value.trim(),
            welcome: document.getElementById("cmsBotWelcome").value.trim()
        });
    }

    function renderAll() {
        renderOverview();
        renderWebsiteEditor();
        renderCatalog();
        renderInquiries();
        renderOrders();
        renderSettings();
        applyTheme(getTheme());
    }

    /* Navigation Switching */
    var VIEW_META = {
        overview: ["Dashboard Overview", "Live snapshot of inventory, quotes, and commercial installations"],
        editor: ["Whole Website Editor (CMS)", "Edit every section, photo, color, and page across the entire Tiger Gym website"],
        catalog: ["Equipment Catalog", "Add, edit, or update pricing and stock \u2014 changes sync live to product.html"],
        inquiries: ["Quote Inquiries Inbox", "Customer quote requests captured from storefront forms"],
        orders: ["Installations & Orders", "Track commercial gym deliveries and on-site installations across Kenya"],
        settings: ["Storefront Settings", "Business contact details and showroom information"]
    };

    function switchView(view) {
        state.view = view;
        document.querySelectorAll(".view-section").forEach(function (sec) {
            sec.hidden = sec.dataset.view !== view;
        });
        document.querySelectorAll(".nav-btn").forEach(function (btn) {
            var active = btn.dataset.nav === view;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-current", active ? "page" : "false");
        });
        var meta = VIEW_META[view] || VIEW_META.overview;
        document.getElementById("topbarHeading").textContent = meta[0];
        document.getElementById("topbarSub").textContent = meta[1];
        closeSidebar();
    }

    function closeSidebar() {
        var sb = document.getElementById("adminSidebar");
        var bd = document.getElementById("sidebarBackdrop");
        if (sb) sb.classList.remove("open");
        if (bd) bd.classList.remove("open");
    }

    /* Product Dialog */
    function setProductImageUI(src) {
        var clean = src || "assets/images/prod-power-rack.jpg";
        var sel = document.getElementById("prodImage");
        var custom = document.getElementById("prodImageCustom");
        var prev = document.getElementById("prodImagePreview");
        if (prev) prev.src = clean;
        if (custom) custom.value = clean;
        if (sel) {
            var hasOpt = Array.prototype.some.call(sel.options, function (o) { return o.value === clean; });
            if (hasOpt) sel.value = clean;
        }
    }

    function openProductDialog(product) {
        var dlg = document.getElementById("productDialog");
        state.editingId = product ? product.id : null;
        document.getElementById("productDialogTitle").textContent = product ? "Edit Gym Equipment" : "Add New Gym Equipment";
        document.getElementById("prodName").value = product ? product.name : "";
        document.getElementById("prodSku").value = product ? product.sku : "TGR-NEW-" + (100 + state.site.catalog.length);
        document.getElementById("prodCategory").value = product ? product.category : "Strength";
        document.getElementById("prodPrice").value = product ? product.price : "";
        document.getElementById("prodStock").value = product ? product.stock : 5;
        setProductImageUI(product ? product.image : "assets/images/prod-power-rack.jpg");
        document.getElementById("prodDesc").value = product ? (product.desc || "") : "";
        dlg.showModal();
    }

    function openOrderDialog() {
        var dlg = document.getElementById("orderDialog");
        document.getElementById("ordClient").value = "";
        document.getElementById("ordLocation").value = "Nairobi";
        document.getElementById("ordPackage").value = "";
        document.getElementById("ordAmount").value = "";
        document.getElementById("ordEta").value = "2027-01-10";
        dlg.showModal();
    }

    function exportCatalogCsv() {
        var header = ["SKU", "Name", "Category", "Price_KSh", "Stock", "Image"];
        var rows = state.site.catalog.map(function (p) {
            return [p.sku, '"' + p.name.replace(/"/g, '""') + '"', p.category, p.price, p.stock, p.image].join(",");
        });
        var csv = [header.join(",")].concat(rows).join("\n");
        var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "tiger-gym-catalog.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Exported tiger-gym-catalog.csv");
    }

    function exportSiteJson() {
        collectWebsiteEditorInputs();
        var jsonStr = JSON.stringify(state.site, null, 2);
        var blob = new Blob([jsonStr], { type: "application/json;charset=utf-8;" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "site-content.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Downloaded site-content.json");
    }

    /* Auth Gate */
    function isAuthenticated() {
        try { return sessionStorage.getItem(KEYS.AUTH) === "ok"; } catch (e) { return false; }
    }

    function updateAuthUI() {
        var authed = isAuthenticated();
        document.getElementById("adminLoginScreen").hidden = authed;
        document.getElementById("adminShell").hidden = !authed;
        if (authed) renderAll();
    }

    function hydrateFromDisk() {
        var statusFetch = fetch("/api/cms-status", { cache: "no-store" })
            .then(function (r) { return r.ok ? r.json() : null; })
            .catch(function () { return null; });
        Promise.all([statusFetch, CMS.fetchDisk()]).then(function (results) {
            var st = results[0];
            state.diskSyncAvailable = !!(st && st.ok);
            state.geminiConfigured = !!(st && st.geminiConfigured);
            var badge = document.getElementById("cmsGeminiStatusBadge");
            if (badge) {
                badge.textContent = state.geminiConfigured ? "Live Gemini AI Connected" : "Built-In Concierge Active";
                badge.className = "badge " + (state.geminiConfigured ? "badge-green" : "badge-blue");
            }
            var disk = results[1];
            if (disk) {
                var localTime = state.site.updatedAt ? Date.parse(state.site.updatedAt) : 0;
                var diskTime = disk.updatedAt ? Date.parse(disk.updatedAt) : 0;
                if (!CMS.loadLocal() || diskTime > localTime) {
                    state.site = mergeWithDefaults(disk);
                }
            }
            if (isAuthenticated()) renderAll();
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        applyTheme(getTheme());
        updateAuthUI();
        hydrateFromDisk();

        document.querySelectorAll(".theme-pill-btn").forEach(function (btn) {
            btn.addEventListener("click", toggleTheme);
        });

        // Login form
        document.getElementById("adminLoginForm").addEventListener("submit", function (e) {
            e.preventDefault();
            var email = document.getElementById("loginEmail").value.trim().toLowerCase();
            var pass = document.getElementById("loginPassword").value.trim();
            var err = document.getElementById("loginError");
            if (email === "danteltiger1@gmail.com" && pass === "tiger2026") {
                err.hidden = true;
                try { sessionStorage.setItem(KEYS.AUTH, "ok"); } catch (ex) { /* ignore */ }
                updateAuthUI();
                showToast("Welcome back to Tiger Gym Admin");
            } else {
                err.hidden = false;
            }
        });

        document.getElementById("signOutBtn").addEventListener("click", function () {
            try { sessionStorage.removeItem(KEYS.AUTH); } catch (ex) { /* ignore */ }
            updateAuthUI();
        });

        // Navigation
        document.querySelectorAll(".nav-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                switchView(btn.dataset.nav);
            });
        });

        document.getElementById("mobileMenuBtn").addEventListener("click", function () {
            document.getElementById("adminSidebar").classList.toggle("open");
            document.getElementById("sidebarBackdrop").classList.toggle("open");
        });
        document.getElementById("sidebarBackdrop").addEventListener("click", closeSidebar);

        // CMS 5-Tab Switcher (Quick Edit | Live Click-to-Edit | All Sections | SEO & Privacy | AI Chatbot)
        var liveFrame = document.getElementById("cmsLiveFrame");
        var vePicker = document.getElementById("vePagePicker");
        var veLaunch = document.getElementById("launchVeLink");

        function loadLiveFrame() {
            if (!liveFrame || !vePicker) return;
            var targetUrl = (vePicker.value || "./") + "?tiger_edit=1";
            if (veLaunch) veLaunch.setAttribute("href", targetUrl);
            liveFrame.setAttribute("src", targetUrl);
        }

        document.querySelectorAll(".cms-tab-btn").forEach(function (tabBtn) {
            tabBtn.addEventListener("click", function () {
                var target = tabBtn.dataset.cmsTab;
                document.querySelectorAll(".cms-tab-btn").forEach(function (b) {
                    var act = b === tabBtn;
                    b.classList.toggle("active", act);
                    b.setAttribute("aria-selected", String(act));
                });
                document.querySelectorAll(".cms-tab-panel").forEach(function (panel) {
                    panel.hidden = panel.dataset.cmsPanel !== target;
                });
                if (target === "live" && liveFrame && liveFrame.getAttribute("src") === "about:blank") {
                    loadLiveFrame();
                }
            });
        });

        if (vePicker) {
            vePicker.addEventListener("change", loadLiveFrame);
        }
        var reloadFrameBtn = document.getElementById("veReloadFrameBtn");
        if (reloadFrameBtn) {
            reloadFrameBtn.addEventListener("click", loadLiveFrame);
        }

        // Live SEO Preview typing updates
        ["cmsSeoTitle", "cmsSeoDesc", "cmsSeoCanonical"].forEach(function (id) {
            var inp = document.getElementById(id);
            if (inp) inp.addEventListener("input", updateSeoPreview);
        });

        // Save private Gemini API key to local server (.tiger-secrets.json)
        var saveKeyBtn = document.getElementById("cmsSaveGeminiKeyBtn");
        if (saveKeyBtn) {
            saveKeyBtn.addEventListener("click", function () {
                var keyVal = (document.getElementById("cmsGeminiKey").value || "").trim();
                fetch("/api/save-ai-key", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ geminiApiKey: keyVal })
                }).then(function (r) { return r.json(); }).then(function (d) {
                    var badge = document.getElementById("cmsGeminiStatusBadge");
                    if (d && d.ok) {
                        state.geminiConfigured = !!d.configured;
                        if (badge) {
                            badge.textContent = d.configured ? "Live Gemini AI Connected" : "Built-In Concierge Active";
                            badge.className = "badge " + (d.configured ? "badge-green" : "badge-blue");
                        }
                        document.getElementById("cmsGeminiKey").value = "";
                        showToast(d.configured ? "Gemini AI key saved privately on server" : "Cleared Gemini key (using built-in concierge)");
                    } else {
                        showToast("Could not save key — make sure server.py is running");
                    }
                }).catch(function () {
                    showToast("API key storage requires local server.py");
                });
            });
        }

        // Add Custom AI Chatbot Q&A Rule
        var addQaBtn = document.getElementById("cmsAddQaBtn");
        if (addQaBtn) {
            addQaBtn.addEventListener("click", function () {
                if (!state.site.chatbot) state.site.chatbot = CMS.deepClone(DEFAULT_SITE.chatbot);
                if (!Array.isArray(state.site.chatbot.customQa)) state.site.chatbot.customQa = [];
                state.site.chatbot.customQa.push({ keywords: "", answer: "" });
                renderChatbotQaList();
                showToast("Added blank Q&A rule — fill keywords & answer, then click Save");
            });
        }

        // Accent color picker + presets
        var accentPicker = document.getElementById("cmsAccentPicker");
        var accentHex = document.getElementById("cmsAccentHex");
        function setAccentUI(hex) {
            accentPicker.value = hex;
            accentHex.value = hex;
            state.site.branding.accentColor = hex;
        }
        accentPicker.addEventListener("input", function () { setAccentUI(accentPicker.value); });
        accentHex.addEventListener("input", function () {
            if (/^#[0-9a-fA-F]{6}$/.test(accentHex.value.trim())) {
                accentPicker.value = accentHex.value.trim();
                state.site.branding.accentColor = accentHex.value.trim();
            }
        });
        document.querySelectorAll(".cms-swatch").forEach(function (sw) {
            sw.addEventListener("click", function () { setAccentUI(sw.dataset.accent); });
        });

        // Expand / Collapse All Accordion sections
        var toggleAllBtn = document.getElementById("cmsToggleAllBtn");
        var accordion = document.getElementById("cmsAccordion");
        function syncToggleAllLabel() {
            var items = accordion.querySelectorAll(":scope > details");
            var allOpen = Array.prototype.every.call(items, function (d) { return d.open; });
            toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
            toggleAllBtn.textContent = allOpen ? "Collapse All Sections" : "Expand All Sections";
        }
        toggleAllBtn.addEventListener("click", function () {
            var expand = toggleAllBtn.getAttribute("aria-expanded") !== "true";
            accordion.querySelectorAll(":scope > details").forEach(function (d) { d.open = expand; });
            syncToggleAllLabel();
        });
        accordion.addEventListener("toggle", function (ev) {
            if (ev.target && ev.target.matches("#cmsAccordion > details")) syncToggleAllLabel();
        }, true);

        // Save & Publish Whole Website buttons
        function handleSaveWholeSite() {
            collectWebsiteEditorInputs();
            renderSettings();
            persistAll("Website changes published").then(function () {
                applyTheme(getTheme());
            });
        }
        document.getElementById("cmsTopSaveBtn").addEventListener("click", handleSaveWholeSite);
        document.getElementById("cmsBottomSaveBtn").addEventListener("click", handleSaveWholeSite);

        // Clear individual page's visual inline edits
        document.getElementById("cmsPageEditsList").addEventListener("click", function (e) {
            var btn = e.target.closest("[data-clear-page-edit]");
            if (!btn) return;
            var pg = btn.dataset.clearPageEdit;
            if (state.site.pageEdits && state.site.pageEdits[pg]) {
                delete state.site.pageEdits[pg];
                persistAll("Cleared visual edits on " + pg).then(renderPageEditsList);
            }
        });

        // Export / Import / Reset Website JSON
        document.getElementById("cmsExportJsonBtn").addEventListener("click", exportSiteJson);
        document.getElementById("cmsImportJsonInput").addEventListener("change", function (e) {
            var file = e.target.files && e.target.files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function () {
                try {
                    var parsed = JSON.parse(String(reader.result || ""));
                    state.site = mergeWithDefaults(parsed);
                    persistAll("Imported website backup JSON").then(renderAll);
                } catch (err) {
                    showToast("Invalid JSON file");
                }
            };
            reader.readAsText(file);
        });
        document.getElementById("cmsResetSiteBtn").addEventListener("click", function () {
            state.site.branding = CMS.deepClone(DEFAULT_SITE.branding);
            state.site.home = CMS.deepClone(DEFAULT_SITE.home);
            state.site.pageEdits = {};
            persistAll("Website text, colors & images restored to defaults").then(renderAll);
        });

        // Catalog quick actions & photo upload inside Product Dialog
        document.getElementById("topAddEquipmentBtn").addEventListener("click", function () {
            switchView("catalog");
            openProductDialog(null);
        });
        document.getElementById("catalogAddBtn").addEventListener("click", function () { openProductDialog(null); });
        document.getElementById("exportCsvBtn").addEventListener("click", exportCatalogCsv);
        document.getElementById("addOrderBtn").addEventListener("click", openOrderDialog);

        document.getElementById("prodImage").addEventListener("change", function (e) {
            setProductImageUI(e.target.value);
        });
        document.getElementById("prodImageCustom").addEventListener("input", function (e) {
            document.getElementById("prodImagePreview").src = e.target.value.trim() || "assets/images/prod-power-rack.jpg";
        });
        document.getElementById("prodImageUpload").addEventListener("change", function (e) {
            var file = e.target.files && e.target.files[0];
            if (!file) return;
            showToast("Uploading " + file.name + "...");
            CMS.uploadImage(file).then(function (res) {
                setProductImageUI(res.path);
                showToast(res.savedToDisk ? "Photo saved to " + res.path : "Photo ready");
            }).catch(function () { showToast("Image upload failed"); });
        });

        // Search & filters
        document.getElementById("catalogSearch").addEventListener("input", function (e) {
            state.searchQuery = e.target.value;
            renderCatalog();
        });
        document.getElementById("catalogCategoryFilter").addEventListener("change", function (e) {
            state.categoryFilter = e.target.value;
            renderCatalog();
        });
        document.getElementById("inquiryStatusFilter").addEventListener("change", function (e) {
            state.inquiryFilter = e.target.value;
            renderInquiries();
        });

        // Catalog table actions
        document.getElementById("catalogTableBody").addEventListener("click", function (e) {
            var editBtn = e.target.closest("[data-edit-product]");
            if (editBtn) {
                var item = state.site.catalog.find(function (p) { return p.id === editBtn.dataset.editProduct; });
                if (item) openProductDialog(item);
                return;
            }
            var delBtn = e.target.closest("[data-delete-product]");
            if (delBtn) {
                var id = delBtn.dataset.deleteProduct;
                state.site.catalog = state.site.catalog.filter(function (p) { return p.id !== id; });
                persistAll("Equipment item removed").then(renderAll);
            }
        });

        // Save Product form
        document.getElementById("productForm").addEventListener("submit", function (e) {
            e.preventDefault();
            var customImg = document.getElementById("prodImageCustom").value.trim();
            var record = {
                id: state.editingId || ("p" + Date.now()),
                name: document.getElementById("prodName").value.trim(),
                sku: document.getElementById("prodSku").value.trim(),
                category: document.getElementById("prodCategory").value,
                price: Number(document.getElementById("prodPrice").value || 0),
                stock: Number(document.getElementById("prodStock").value || 0),
                image: customImg || document.getElementById("prodImage").value,
                desc: document.getElementById("prodDesc").value.trim()
            };
            if (state.editingId) {
                state.site.catalog = state.site.catalog.map(function (p) { return p.id === state.editingId ? record : p; });
            } else {
                state.site.catalog.unshift(record);
            }
            document.getElementById("productDialog").close();
            persistAll(state.editingId ? ("Updated " + record.name) : ("Added " + record.name)).then(renderAll);
        });

        // Save Order form
        document.getElementById("orderForm").addEventListener("submit", function (e) {
            e.preventDefault();
            var ord = {
                id: "ORD-" + (2605 + state.site.orders.length),
                client: document.getElementById("ordClient").value.trim(),
                location: document.getElementById("ordLocation").value.trim(),
                packageName: document.getElementById("ordPackage").value.trim(),
                amount: Number(document.getElementById("ordAmount").value || 0),
                stage: "Scheduled",
                eta: document.getElementById("ordEta").value
            };
            state.site.orders.unshift(ord);
            document.getElementById("orderDialog").close();
            persistAll("Created installation order " + ord.id).then(renderAll);
        });

        // Inquiry actions
        document.getElementById("inquiriesTableBody").addEventListener("click", function (e) {
            var viewBtn = e.target.closest("[data-view-inquiry]");
            if (viewBtn) {
                var inq = state.site.inquiries.find(function (i) { return i.id === viewBtn.dataset.viewInquiry; });
                if (!inq) return;
                document.getElementById("inqDlgName").textContent = inq.name;
                document.getElementById("inqDlgMeta").textContent = inq.subject + " \u2022 " + inq.date;
                document.getElementById("inqDlgMessage").textContent = inq.message;
                var callLink = document.getElementById("inqDlgCall");
                callLink.href = "tel:" + inq.phone;
                callLink.textContent = "Call " + inq.phone;
                var mailLink = document.getElementById("inqDlgEmail");
                mailLink.href = "mailto:" + inq.email + "?subject=" + encodeURIComponent("Re: " + inq.subject + " - Tiger Gym Equipment Supplier");
                document.getElementById("inquiryDialog").showModal();
                return;
            }
            var delBtn = e.target.closest("[data-delete-inquiry]");
            if (delBtn) {
                state.site.inquiries = state.site.inquiries.filter(function (i) { return i.id !== delBtn.dataset.deleteInquiry; });
                persistAll("Inquiry removed").then(renderAll);
            }
        });

        document.getElementById("inquiriesTableBody").addEventListener("change", function (e) {
            var sel = e.target.closest("[data-inquiry-status]");
            if (!sel) return;
            var id = sel.dataset.inquiryStatus;
            state.site.inquiries = state.site.inquiries.map(function (i) {
                return i.id === id ? Object.assign({}, i, { status: sel.value }) : i;
            });
            persistAll("Inquiry marked as " + sel.value).then(renderAll);
        });

        // Order stage updates
        document.getElementById("ordersTableBody").addEventListener("change", function (e) {
            var sel = e.target.closest("[data-order-stage]");
            if (!sel) return;
            var id = sel.dataset.orderStage;
            state.site.orders = state.site.orders.map(function (o) {
                return o.id === id ? Object.assign({}, o, { stage: sel.value }) : o;
            });
            persistAll("Order " + id + " marked as " + sel.value).then(renderAll);
        });

        // Store Settings save (synced directly with Website Editor branding!)
        document.getElementById("settingsForm").addEventListener("submit", function (e) {
            e.preventDefault();
            state.site.branding.brandName = document.getElementById("setBrand").value.trim();
            state.site.branding.phone = document.getElementById("setPhone").value.trim();
            state.site.branding.email = document.getElementById("setEmail").value.trim();
            state.site.branding.address = document.getElementById("setAddress").value.trim();
            state.site.branding.hours = document.getElementById("setHours").value.trim();
            persistAll("Storefront settings saved").then(renderWebsiteEditor);
        });

        document.getElementById("resetDemoBtn").addEventListener("click", function () {
            state.site = CMS.deepClone(DEFAULT_SITE);
            persistAll("All demo & website data restored to defaults").then(renderAll);
        });

        // Dialog close buttons
        document.querySelectorAll("[data-close-dialog]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var dlg = btn.closest("dialog");
                if (dlg) dlg.close();
            });
        });

        // Multi-tab live sync
        window.addEventListener("storage", function (ev) {
            if (ev.key === KEYS.THEME) applyTheme(ev.newValue === "dark" ? "dark" : "light");
            if (ev.key === KEYS.SITE || ev.key === KEYS.INQUIRIES) {
                var local = CMS.loadLocal();
                if (local) {
                    state.site = mergeWithDefaults(local);
                    if (isAuthenticated()) renderAll();
                }
            }
        });
    });
})();
