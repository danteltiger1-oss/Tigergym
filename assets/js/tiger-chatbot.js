/* ==========================================================================
   TIGER GYM EQUIPMENT SUPPLIER — REALISTIC AI SALES CONCIERGE CHATBOT
   - Live Gemini AI (gemini-helium via /api/chat) when configured in Admin
   - Realistic multi-turn conversational sales concierge out-of-the-box
   - Naturally asks for & captures customer Name, Phone/WhatsApp, and Email
     and saves verified leads directly to Admin -> Quote Inquiries
   ========================================================================== */
(function () {
    "use strict";

    if (/\/admin(\/|$|\.html)/i.test(window.location.pathname)) return;
    if (new URLSearchParams(window.location.search).get("tiger_edit") === "1") return;

    var SESSION_KEY = "tiger-chat-session-v2";

    var DEFAULT_CHATBOT = {
        enabled: true,
        botName: "Tiger Sales Concierge",
        subtitle: "Online now \u00b7 Replies in seconds",
        welcome: "Hi there! Welcome to Tiger Gym Equipment Supplier. Are you outfitting a commercial gym, setting up a home gym, or looking for pricing on a specific machine?",
        customQa: [
            {
                keywords: "flooring,rubber,mat,turf,sled",
                answer: "We supply 15mm & 20mm commercial high-density rubber gym tiles and custom sprint sled turf with full on-site installation. How large is your floor space (in sq ft or m\u00b2)?"
            },
            {
                keywords: "payment,mpesa,m-pesa,installment,deposit,lpo,invoice",
                answer: "We accept M-Pesa, bank transfer, and approved corporate or institutional LPOs. Commercial fit-outs typically start with a 50% deposit and the balance upon delivery & assembly."
            }
        ]
    };

    var KENYA_CITIES = [
        "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Kiambu",
        "Karen", "Westlands", "Kilimani", "Runda", "Kileleshwa", "Lavington",
        "Naivasha", "Nanyuki", "Nyeri", "Machakos", "Malindi", "Diani", "Kitale",
        "Kakamega", "Meru", "Embu", "Kisii", "Uganda", "Kampala", "Tanzania", "Arusha", "Kigali"
    ];

    function getSiteData() {
        try {
            if (window.TigerCMS && typeof window.TigerCMS.loadLocal === "function") {
                var d = window.TigerCMS.loadLocal();
                if (d) return d;
            }
            var raw = localStorage.getItem("tiger-site-cms-v1");
            if (raw) return JSON.parse(raw);
        } catch (e) { /* ignore */ }
        return null;
    }

    function getBotConfig() {
        var site = getSiteData();
        var cfg = (site && site.chatbot) ? site.chatbot : {};
        return {
            enabled: cfg.enabled !== false,
            botName: cfg.botName || DEFAULT_CHATBOT.botName,
            subtitle: cfg.subtitle || DEFAULT_CHATBOT.subtitle,
            welcome: cfg.welcome || DEFAULT_CHATBOT.welcome,
            customQa: Array.isArray(cfg.customQa) && cfg.customQa.length ? cfg.customQa : DEFAULT_CHATBOT.customQa
        };
    }

    function getBranding() {
        var site = getSiteData();
        var b = (site && site.branding) ? site.branding : {};
        return {
            brandName: b.brandName || "Tiger Gym Equipment Supplier",
            phone: b.phone || "+254 769 089 673",
            email: b.email || "danteltiger1@gmail.com",
            address: b.address || "Mombasa Road Commercial Hub, Nairobi, Kenya",
            hours: b.hours || "Mon to Sat : 8:00 AM to 6:30 PM"
        };
    }

    function getCatalog() {
        var site = getSiteData();
        if (site && Array.isArray(site.catalog) && site.catalog.length) return site.catalog;
        try {
            var raw = localStorage.getItem("tiger-catalog-v1");
            if (raw) {
                var parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) return parsed;
            }
        } catch (e) { /* ignore */ }
        return [
            { id: "p1", sku: "TGR-PR-900", name: "Tiger Pro Commercial Power Rack", category: "Strength", price: 185000, stock: 8, image: "assets/images/prod-power-rack.jpg" },
            { id: "p2", sku: "TGR-TM-900", name: "Tiger T-900 Commercial Treadmill", category: "Cardio", price: 245000, stock: 5, image: "assets/images/prod-treadmill.jpg" },
            { id: "p3", sku: "TGR-DB-50", name: "Rubber Hex Dumbbell Set & Rack", category: "Free Weights", price: 145000, stock: 12, image: "assets/images/prod-dumbbells.jpg" },
            { id: "p4", sku: "TGR-BB-150", name: "Olympic Barbell & 150kg Bumper Set", category: "Free Weights", price: 92000, stock: 15, image: "assets/images/prod-barbell-plates.jpg" },
            { id: "p5", sku: "TGR-CC-200", name: "Dual Pulley Cable Crossover Machine", category: "Functional", price: 265000, stock: 4, image: "assets/images/prod-cable-crossover.jpg" },
            { id: "p6", sku: "TGR-WB-350", name: "Commercial Adjustable FID Weight Bench", category: "Strength", price: 38500, stock: 18, image: "assets/images/prod-weight-bench.jpg" },
            { id: "p7", sku: "TGR-SB-400", name: "Tiger S-Pro Magnetic Spin Bike", category: "Cardio", price: 64000, stock: 14, image: "assets/images/prod-spin-bike.jpg" },
            { id: "p8", sku: "TGR-RW-500", name: "Commercial Air & Magnetic Rower", category: "Cardio", price: 118000, stock: 3, image: "assets/images/prod-rowing-machine.jpg" },
            { id: "p9", sku: "TGR-KB-32", name: "Competition Cast Iron Kettlebell Set", category: "Free Weights", price: 48000, stock: 20, image: "assets/images/prod-kettlebells.jpg" }
        ];
    }

    function formatKSh(n) {
        return "KSh " + Number(n || 0).toLocaleString("en-KE");
    }

    function nowTimeStr() {
        try {
            return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        } catch (e) {
            return "";
        }
    }

    function getWaUrl(text) {
        var digits = getBranding().phone.replace(/\D/g, "") || "254769089673";
        return "https://wa.me/" + digits + "?text=" + encodeURIComponent(text);
    }

    /* ======================================================================
       CONVERSATION STATE & SMART CONTACT EXTRACTION (NAME, PHONE, EMAIL)
       ====================================================================== */
    function createEmptySession() {
        return {
            interactionId: null,
            messages: [],
            lead: {
                name: "",
                phone: "",
                email: "",
                city: "",
                interest: "",
                qty: 1,
                lastProduct: null,
                collecting: false,
                awaiting: null, // "name" | "phone" | "email" | null
                savedToAdmin: false,
                turnsSincePrompt: 0
            }
        };
    }

    function loadSession() {
        try {
            var raw = sessionStorage.getItem(SESSION_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && parsed.lead && Array.isArray(parsed.messages)) return parsed;
            }
        } catch (e) { /* ignore */ }
        return createEmptySession();
    }

    function saveSession(sess) {
        try {
            var copy = {
                interactionId: sess.interactionId,
                messages: sess.messages.slice(-30),
                lead: sess.lead
            };
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(copy));
        } catch (e) { /* ignore */ }
    }

    function extractEntities(text, lead) {
        var found = { name: "", phone: "", email: "", city: "", qty: null };
        var clean = String(text || "").trim();

        // 1. Extract Email
        var emailMatch = clean.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (emailMatch) {
            found.email = emailMatch[0].toLowerCase();
        }

        // 2. Extract Phone / WhatsApp number (Kenyan 07xx/01xx/+254 or international)
        var phoneMatch = clean.match(/(?:\+?254[\s-]?[17]\d{2}[\s-]?\d{3}[\s-]?\d{3}|\b0[17]\d{2}[\s-]?\d{3}[\s-]?\d{3}\b|\+\d{10,14})/);
        if (phoneMatch) {
            found.phone = phoneMatch[0].replace(/\s+/g, " ").trim();
        }

        // 3. Extract City
        for (var i = 0; i < KENYA_CITIES.length; i++) {
            var reCity = new RegExp("\\b" + KENYA_CITIES[i] + "\\b", "i");
            if (reCity.test(clean)) {
                found.city = KENYA_CITIES[i];
                break;
            }
        }

        // 4. Extract Quantity (e.g. "2 treadmills", "need 3 of them", "5 units")
        var qtyMatch = clean.match(/\b([1-9]\d?)\s*(?:x\b|units?|pieces?|sets?|treadmills?|racks?|benches?|bikes?|rowers?|dumbbells?|barbells?|kettlebells?|crossovers?|of them|please)?\b/i);
        if (qtyMatch && !phoneMatch && Number(qtyMatch[1]) <= 50) {
            // Avoid mistaking "3d" or "150kg" or "300k" for quantity
            if (!/\b\d+\s*(?:d\b|kg|k\b|mm|sq|hp|years?|days?)/i.test(clean.slice(qtyMatch.index, qtyMatch.index + 12))) {
                found.qty = Number(qtyMatch[1]);
            }
        }

        // 5. Extract Name explicitly ("my name is ...", "I am ...", "I'm ...") OR when awaiting name
        var explicitName = clean.match(/(?:my name is|i am|i'm|this is|call me)\s+([A-Z][a-zA-Z]+(?:\s+[A-Z]?[a-zA-Z]+){0,2})/i);
        if (explicitName) {
            found.name = explicitName[1].trim();
        } else if (lead.awaiting === "name" && !emailMatch && !phoneMatch) {
            var candidate = clean.replace(/^(hi|hello|hey|sure|yes|okay|ok|it's|its)\b[\s,.-]*/i, "").trim();
            if (candidate.length >= 2 && candidate.length <= 45 && !/[?!0-9@]/.test(candidate) && candidate.split(/\s+/).length <= 4) {
                if (!/^(skip|no|later|cancel|price|quote|home|commercial|treadmill|rack)$/i.test(candidate)) {
                    found.name = candidate.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
                }
            }
        }

        return found;
    }

    function matchCatalogProducts(text) {
        var catalog = getCatalog();
        var cleaned = String(text || "").replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, " ");
        var q = cleaned.toLowerCase();
        var words = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 3; });
        var stopWords = {
            the: 1, and: 1, for: 1, you: 1, are: 1, how: 1, much: 1, can: 1, get: 1,
            want: 1, need: 1, buy: 1, order: 1, price: 1, cost: 1, quote: 1, please: 1,
            what: 1, have: 1, gym: 1, equipment: 1, commercial: 1, home: 1, deliver: 1,
            delivered: 1, delivery: 1, kenya: 1, nairobi: 1, mombasa: 1, with: 1, your: 1,
            this: 1, that: 1, com: 1, org: 1, net: 1, gmail: 1, yahoo: 1, email: 1,
            phone: 1, number: 1, whatsapp: 1, unit: 1, units: 1, set: 1, sets: 1, pro: 1
        };
        var meaningful = words.filter(function (w) { return !stopWords[w] && w.length >= 3; });
        if (!meaningful.length) return [];

        return catalog.filter(function (item) {
            var hay = (item.name + " " + item.category + " " + (item.sku || "") + " " + (item.desc || "")).toLowerCase();
            return meaningful.some(function (w) {
                var stem = w.replace(/s$/, "");
                if (stem.length < 3) return false;
                var re = new RegExp("\\b" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
                return re.test(hay);
            });
        });
    }

    function persistLeadToAdmin(sess) {
        var lead = sess.lead;
        if (!lead.phone && !lead.email) return false;
        var transcriptLines = sess.messages.slice(-10).map(function (m) {
            return (m.role === "user" ? "Customer: " : "Concierge: ") + m.text;
        }).join("\n");

        var subject = lead.interest
            ? ("AI Chat Quote — " + lead.interest)
            : (lead.lastProduct ? ("AI Chat Quote — " + lead.lastProduct.name) : "AI Chat Equipment Inquiry");

        var summaryMsg =
            (lead.city ? ("Delivery City: " + lead.city + "\n") : "") +
            (lead.lastProduct ? ("Interested Equipment: " + (lead.qty > 1 ? (lead.qty + "x ") : "") + lead.lastProduct.name + " (" + formatKSh(lead.lastProduct.price * (lead.qty || 1)) + ")\n") : "") +
            "\n--- Chat Summary ---\n" + transcriptLines;

        try {
            var raw = localStorage.getItem("tiger-inquiries-v1");
            var list = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(list)) list = [];

            // Update existing chat lead in this session if already saved once, else prepend new
            var existingIdx = lead.adminInquiryId
                ? list.findIndex(function (x) { return x.id === lead.adminInquiryId; })
                : -1;

            var record = {
                id: lead.adminInquiryId || ("inq-chat-" + Date.now()),
                name: lead.name || "Website Chat Visitor",
                email: lead.email || "Not provided",
                phone: lead.phone || "Not provided",
                subject: subject,
                message: summaryMsg,
                status: "New",
                date: new Date().toISOString().slice(0, 10)
            };

            if (existingIdx !== -1) {
                list[existingIdx] = record;
            } else {
                list.unshift(record);
                lead.adminInquiryId = record.id;
            }

            localStorage.setItem("tiger-inquiries-v1", JSON.stringify(list));
            lead.savedToAdmin = true;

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

    function nextMissingContactStep(lead) {
        if (!lead.name) return "name";
        if (!lead.phone) return "phone";
        if (!lead.email) return "email";
        return null;
    }

    function buildContactPrompt(step, lead, prefixNote) {
        var pre = prefixNote ? (prefixNote + "\n\n") : "";
        if (step === "name") {
            return pre + "May I get your name so our sales specialist knows who to address the quote to?";
        }
        if (step === "phone") {
            var hi = lead.name ? ("Thanks, " + lead.name + "! ") : "Got it! ";
            return pre + hi + "What's the best phone or WhatsApp number to reach you on (for example, 07XX XXX XXX)?";
        }
        if (step === "email") {
            var thanks = lead.name ? ("Appreciate it, " + lead.name + ". ") : "Perfect! ";
            return pre + thanks + "Could you also share your email address so we can send your formal PDF proforma invoice & 3D floor plan? (Or type 'skip' if you prefer WhatsApp only.)";
        }
        return "";
    }

    function buildCompletionReply(lead) {
        var itemLine = lead.lastProduct
            ? (" for " + (lead.qty > 1 ? (lead.qty + "x ") : "") + lead.lastProduct.name + " (" + formatKSh(lead.lastProduct.price * (lead.qty || 1)) + ")")
            : "";
        var cityLine = lead.city ? (" with delivery to " + lead.city) : "";
        var contactBits = [];
        if (lead.phone) contactBits.push("Phone/WhatsApp: " + lead.phone);
        if (lead.email && lead.email !== "Skipped") contactBits.push("Email: " + lead.email);

        return {
            text: "Thank you" + (lead.name ? (", " + lead.name) : "") + "! I've sent your request" + itemLine + cityLine + " straight to our Nairobi sales desk.\n\n" +
                contactBits.join(" \u00b7 ") +
                "\n\nOne of our equipment specialists will follow up shortly. If you'd like an instant reply right now, you can also tap WhatsApp below with your details already filled in.",
            showWa: true,
            waSummary: true
        };
    }

    /* Local Realistic Multi-Turn Sales Concierge Engine */
    function generateLocalReply(userText, sess) {
        var q = String(userText || "").trim();
        var lower = q.toLowerCase();
        var cfg = getBotConfig();
        var b = getBranding();
        var catalog = getCatalog();
        var lead = sess.lead;

        // Allow skipping email if user prefers WhatsApp only
        if (lead.awaiting === "email" && /^(skip|no|none|whatsapp only|no email|later)/i.test(lower)) {
            lead.email = "Skipped";
            lead.awaiting = null;
            lead.collecting = false;
            persistLeadToAdmin(sess);
            return buildCompletionReply(lead);
        }

        // Extract Name, Phone, Email, City, Qty automatically on EVERY turn
        var ent = extractEntities(q, lead);
        var newlyCaptured = [];
        if (ent.name && !lead.name) { lead.name = ent.name; newlyCaptured.push("name"); }
        if (ent.phone) { lead.phone = ent.phone; newlyCaptured.push("phone"); }
        if (ent.email) { lead.email = ent.email; newlyCaptured.push("email"); }
        if (ent.city) { lead.city = ent.city; }
        if (ent.qty && ent.qty > 0) { lead.qty = ent.qty; }

        // If user just supplied contact info while we were collecting (or volunteered phone/email!)
        if (newlyCaptured.length > 0) {
            if (lead.phone || lead.email) {
                persistLeadToAdmin(sess);
            }
            // Did they also ask about a product in the same message?
            var matchedHere = matchCatalogProducts(q);
            if (matchedHere.length > 0) {
                lead.lastProduct = matchedHere[0];
                lead.interest = matchedHere[0].name;
            }
            var nextStep = nextMissingContactStep(lead);
            if (!nextStep) {
                lead.collecting = false;
                lead.awaiting = null;
                return buildCompletionReply(lead);
            }
            lead.collecting = true;
            lead.awaiting = nextStep;
            var ack = "";
            if (newlyCaptured.indexOf("phone") !== -1 && newlyCaptured.indexOf("email") !== -1) {
                ack = "Thanks! I've noted both your number (" + lead.phone + ") and email (" + lead.email + ").";
            } else if (newlyCaptured.indexOf("phone") !== -1) {
                ack = "Got your number (" + lead.phone + ") \u2014 saved for our sales desk.";
            } else if (newlyCaptured.indexOf("email") !== -1) {
                ack = "Got your email (" + lead.email + ") \u2014 saved for your quote.";
            }
            return {
                text: buildContactPrompt(nextStep, lead, ack),
                products: matchedHere.length ? matchedHere.slice(0, 2) : undefined,
                showWa: false
            };
        }

        // If user answered invalid phone/email while specifically asked
        if (lead.awaiting === "phone" && !/^(price|catalog|home|commercial|cancel|nevermind|stop)/i.test(lower) && q.length <= 28) {
            return {
                text: "That doesn't quite look like a phone number \u2014 could you share a reachable number like 07XX XXX XXX or +254 7XX XXX XXX? (Or tap WhatsApp below to message us directly.)",
                showWa: true
            };
        }
        if (lead.awaiting === "email" && !/^(price|catalog|home|commercial|cancel|nevermind|stop)/i.test(lower) && q.indexOf(" ") === -1 && q.length <= 40) {
            return {
                text: "Could you double-check that email address (e.g. name@gmail.com)? You can also type 'skip' if you only want us to reach you on WhatsApp.",
                showWa: false
            };
        }

        // 1. Check Admin Custom Q&A Knowledge Base
        for (var i = 0; i < cfg.customQa.length; i++) {
            var qa = cfg.customQa[i];
            var keys = String(qa.keywords || "").toLowerCase().split(",").map(function (k) { return k.trim(); }).filter(Boolean);
            if (keys.some(function (k) { return lower.indexOf(k) !== -1; })) {
                return { text: qa.answer, showWa: true };
            }
        }

        // 2. User explicitly asks for a quote / callback / buy / order / invoice / talk to sales
        if (/\b(quote|quotation|proforma|invoice|buy|order|purchase|callback|call me|reach me|talk to|speak to|sales|book|visit showroom|send me)\b/.test(lower)) {
            var quoteMatches = matchCatalogProducts(q);
            if (quoteMatches.length > 0) {
                lead.lastProduct = quoteMatches[0];
                lead.interest = (lead.qty > 1 ? (lead.qty + "x ") : "") + quoteMatches[0].name;
            } else if (ent.qty && lead.lastProduct) {
                lead.interest = ent.qty + "x " + lead.lastProduct.name;
            }
            lead.collecting = true;
            var step = nextMissingContactStep(lead);
            if (!step) {
                persistLeadToAdmin(sess);
                return buildCompletionReply(lead);
            }
            lead.awaiting = step;
            var quoteIntro = lead.lastProduct
                ? ("I'd be happy to prepare a formal KSh quote for " + (lead.qty > 1 ? (lead.qty + "x ") : "") + lead.lastProduct.name + " (" + formatKSh(lead.lastProduct.price * (lead.qty || 1)) + ")" + (lead.city ? (" delivered to " + lead.city) : "") + ".")
                : "I'd be glad to have our Nairobi sales team send you an itemized KSh quote and 3D layout options.";
            return { text: buildContactPrompt(step, lead, quoteIntro), products: quoteMatches.length ? quoteMatches.slice(0, 2) : undefined, showWa: true };
        }

        // 3. Specific equipment match from live catalog
        var matches = matchCatalogProducts(q);
        if (matches.length > 0 && !/\b(deliver|ship|warrant|guarantee|hour|open|location|address|where are you)\b/.test(lower)) {
            lead.lastProduct = matches[0];
            lead.interest = matches[0].name;
            lead.turnsSincePrompt += 1;

            var top = matches.slice(0, 3);
            var intro = "";
            if (top.length === 1) {
                var p = top[0];
                var totalNote = (ent.qty && ent.qty > 1)
                    ? (" For " + ent.qty + " units, that comes to " + formatKSh(p.price * ent.qty) + " before bulk discount.")
                    : "";
                intro = "We have the " + p.name + " in stock at " + formatKSh(p.price) + "." + totalNote +
                    (p.desc ? (" " + p.desc) : "");
            } else {
                intro = "Here are the matching commercial machines we currently have ready in Nairobi:";
            }

            // Naturally invite contact details for a formal quote
            var follow = "";
            if (!lead.savedToAdmin) {
                var mStep = nextMissingContactStep(lead);
                if (ent.qty || ent.city || lead.turnsSincePrompt >= 2) {
                    lead.collecting = true;
                    lead.awaiting = mStep;
                    follow = "\n\nWould you like me to send a formal KSh quote" + (lead.city ? (" including delivery to " + lead.city) : "") + "? " + buildContactPrompt(mStep, lead, "");
                } else {
                    follow = "\n\nLet me know how many units you need or your delivery city, and I can put together a formal quote for your phone or email.";
                }
            }
            return { text: intro + follow, products: top, showWa: true };
        }

        // 4. Follow-up quantity or city referring to previous product ("I need 2 delivered to Mombasa")
        if (lead.lastProduct && (ent.qty || ent.city || /\b(yes|sure|okay|interested|that one|send it)\b/.test(lower))) {
            var qty = lead.qty || 1;
            var est = formatKSh(lead.lastProduct.price * qty);
            var cityNote = lead.city ? (" to " + lead.city) : "";
            var s = nextMissingContactStep(lead);
            if (!s) {
                persistLeadToAdmin(sess);
                return buildCompletionReply(lead);
            }
            lead.collecting = true;
            lead.awaiting = s;
            return {
                text: buildContactPrompt(
                    s,
                    lead,
                    "Great \u2014 " + qty + "x " + lead.lastProduct.name + " comes to " + est + cityNote + " (bulk discounts apply on multi-unit orders)."
                ),
                showWa: true
            };
        }

        // 5. Home Gym Package
        if (/home\s*gym|personal|starter|house|garage|apartment/.test(lower)) {
            lead.interest = "Home Gym Pro Package";
            var homeItems = catalog.filter(function (p) { return /rack|barbell|bench/i.test(p.name); }).slice(0, 3);
            var stepH = nextMissingContactStep(lead);
            lead.collecting = true;
            lead.awaiting = stepH;
            return {
                text: "Our bestselling Home Gym Pro Package is KSh 315,500 \u2014 it includes the Tiger Pro Power Rack, Olympic Barbell & 150kg Bumper Set, and Adjustable FID Bench with free Nairobi delivery & setup.\n\nI can send you a customized package breakdown for your space. " + buildContactPrompt(stepH, lead, ""),
                products: homeItems,
                showWa: true
            };
        }

        // 6. Commercial Gym / Hotel / 3D Layout / Wholesale
        if (/commercial|club|hotel|fit.?out|wholesale|bulk|3d|layout|container|school|corporate/.test(lower)) {
            lead.interest = "Commercial Gym Fit-Out";
            var stepC = nextMissingContactStep(lead);
            lead.collecting = true;
            lead.awaiting = stepC;
            return {
                text: "We specialize in turnkey commercial gyms, hotel wellness suites, and corporate clubs across East Africa \u2014 including a free 3D floor plan, factory-direct wholesale rates, rubber flooring, and full installation.\n\nLet's get a tailored proposal sent over to you. " + buildContactPrompt(stepC, lead, ""),
                showWa: true
            };
        }

        // 7. General Prices / Catalog
        if (/price|cost|how much|list|catalog|equipment|machine|products?/.test(lower)) {
            return {
                text: "Here are some of our flagship commercial & home machines currently in stock in Nairobi (all " + catalog.length + " lines are live in our Equipment Catalog). Tell me which machine you're eyeing and I'll calculate a quick quote for you:",
                products: catalog.slice(0, 3),
                catalogLink: true,
                showWa: true
            };
        }

        // 8. Delivery & Shipping
        if (/deliver|ship|transport|install|assembl/.test(lower) || ent.city) {
            var cityText = ent.city
                ? ("Yes, we deliver and install directly in " + ent.city + "! ")
                : "";
            return {
                text: cityText + "Nairobi & environs orders get same-day or next-day delivery & on-site assembly (FREE on orders over KSh 150,000). Across Mombasa, Kisumu, Nakuru, Eldoret & East Africa, scheduled delivery and technician setup takes 2\u20134 days.\n\nWant a freight & equipment quote sent to your WhatsApp or email? Just share your name and number!",
                showWa: true
            };
        }

        // 9. Warranty & Spares
        if (/warrant|guarantee|spare|service|repair|maintain|part/.test(lower)) {
            return {
                text: "Every commercial steel frame carries a 3-year warranty, AC treadmill motors & electronics carry 1\u20132 years, and we stock local replacement cables, belts, pulleys, bearings, and upholstery right here in Nairobi.",
                showWa: true
            };
        }

        // 10. Location, Hours & Contact
        if (/where|locat|address|showroom|visit|hour|open|time|phone|call|email|contact|whatsapp/.test(lower)) {
            return {
                text: "You can reach or visit us anytime:\n\u2022 Showroom: " + b.address + "\n\u2022 Hours: " + b.hours + "\n\u2022 Call / WhatsApp: " + b.phone + "\n\u2022 Email: " + b.email + "\n\nWould you like to book a showroom visit or have our sales team call you back? Just drop your name and number here.",
                showWa: true
            };
        }

        // 11. Warm Greeting
        if (/^(hi|hello|hey|habari|jambo|sasa|good\s*(morning|afternoon|evening))\b/.test(lower)) {
            return {
                text: "Hi! Welcome to " + b.brandName + ". How can I help today \u2014 are you looking for specific machine prices in KSh, a home gym bundle, or a full commercial gym setup?",
                showWa: false
            };
        }

        // 12. Conversational fallback that gently offers human sales follow-up
        var fallbackStep = nextMissingContactStep(lead);
        if (fallbackStep && !lead.savedToAdmin) {
            lead.collecting = true;
            lead.awaiting = fallbackStep;
            return {
                text: "Thanks for reaching out! To give you the most accurate pricing and specifications for your setup, I can have our Nairobi equipment specialist get right back to you.\n\n" + buildContactPrompt(fallbackStep, lead, ""),
                catalogLink: true,
                showWa: true
            };
        }

        return {
            text: "Got it! I've updated your notes for our sales team. You can also browse our live Equipment Catalog or message us directly on WhatsApp at " + b.phone + ".",
            catalogLink: true,
            showWa: true
        };
    }

    /* Try live Gemini AI (/api/chat) when running on local server.py, else use realistic local engine */
    function fetchSmartReply(userText, sess) {
        var h = window.location.hostname || "";
        if (h !== "127.0.0.1" && h !== "localhost") {
            return Promise.resolve(generateLocalReply(userText, sess));
        }

        var lead = sess.lead;
        // Compute entity preview WITHOUT mutating sess.lead yet, so local fallback sees fresh captures cleanly
        var preEnt = extractEntities(userText, lead);
        var matchedProds = matchCatalogProducts(userText);
        var projectedLead = {
            name: lead.name || preEnt.name || "",
            phone: preEnt.phone || lead.phone || "",
            email: preEnt.email || lead.email || "",
            city: preEnt.city || lead.city || "",
            interest: (matchedProds.length ? matchedProds[0].name : lead.interest) || ""
        };

        var opts = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: userText,
                previousInteractionId: sess.interactionId || null,
                lead: projectedLead
            })
        };
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
            opts.signal = AbortSignal.timeout(12000);
        }

        return fetch("/api/chat", opts)
            .then(function (res) { return res.ok ? res.json() : null; })
            .then(function (data) {
                if (data && data.ok && data.mode === "gemini" && data.reply) {
                    if (data.interactionId) sess.interactionId = data.interactionId;
                    if (preEnt.name && !lead.name) lead.name = preEnt.name;
                    if (preEnt.phone) lead.phone = preEnt.phone;
                    if (preEnt.email) lead.email = preEnt.email;
                    if (preEnt.city) lead.city = preEnt.city;
                    if (preEnt.qty && preEnt.qty > 0) lead.qty = preEnt.qty;
                    if (matchedProds.length) {
                        lead.lastProduct = matchedProds[0];
                        lead.interest = matchedProds[0].name;
                    }
                    if (lead.phone || lead.email) {
                        persistLeadToAdmin(sess);
                    }
                    return {
                        text: data.reply,
                        products: matchedProds.length ? matchedProds.slice(0, 3) : undefined,
                        showWa: true,
                        waSummary: !!(lead.phone || lead.email)
                    };
                }
                return generateLocalReply(userText, sess);
            })
            .catch(function () {
                return generateLocalReply(userText, sess);
            });
    }

    /* ======================================================================
       MOUNT REALISTIC CHATBOT WIDGET
       ====================================================================== */
    function mountChatbot() {
        var cfg = getBotConfig();
        if (!cfg.enabled) return;
        if (document.getElementById("tigerAiLauncher")) return;

        var sess = loadSession();

        var launcher = document.createElement("button");
        launcher.type = "button";
        launcher.id = "tigerAiLauncher";
        launcher.className = "tiger-ai-launcher";
        launcher.setAttribute("aria-expanded", "false");
        launcher.setAttribute("aria-controls", "tigerAiPanel");
        launcher.innerHTML = '<span class="tiger-ai-online-dot" aria-hidden="true"></span><i class="fa-solid fa-comments" aria-hidden="true"></i><span>Chat With Us</span>';

        var panel = document.createElement("section");
        panel.id = "tigerAiPanel";
        panel.className = "tiger-ai-panel";
        panel.hidden = true;
        panel.setAttribute("aria-label", cfg.botName);

        // Header with realistic online avatar + Reset + Close
        var head = document.createElement("div");
        head.className = "tiger-ai-head";

        var headLeft = document.createElement("div");
        headLeft.className = "tiger-ai-head-left";
        var avatar = document.createElement("div");
        avatar.className = "tiger-ai-avatar";
        avatar.innerHTML = '<i class="fa-solid fa-headset" aria-hidden="true"></i><span class="tiger-ai-online-dot" aria-hidden="true"></span>';

        var headInfo = document.createElement("div");
        var headTitle = document.createElement("strong");
        headTitle.textContent = cfg.botName;
        var headSub = document.createElement("small");
        headSub.textContent = cfg.subtitle;
        headInfo.append(headTitle, headSub);
        headLeft.append(avatar, headInfo);

        var headBtns = document.createElement("div");
        headBtns.className = "tiger-ai-head-btns";

        var resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "tiger-ai-icon-btn";
        resetBtn.title = "Start new conversation";
        resetBtn.setAttribute("aria-label", "Start new conversation");
        resetBtn.innerHTML = '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i>';

        var closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "tiger-ai-close";
        closeBtn.setAttribute("aria-label", "Close chat");
        closeBtn.textContent = "\u00d7";

        headBtns.append(resetBtn, closeBtn);
        head.append(headLeft, headBtns);

        // Subtle Contact Captured Strip (visible once Name/Phone/Email starts being collected)
        var leadBar = document.createElement("div");
        leadBar.className = "tiger-ai-lead-bar";
        leadBar.hidden = true;

        var messages = document.createElement("div");
        messages.className = "tiger-ai-messages";
        messages.setAttribute("aria-live", "polite");

        var chipsBar = document.createElement("div");
        chipsBar.className = "tiger-ai-chips";
        [
            "Get a Quote",
            "Equipment Prices",
            "Home Gym Package",
            "Commercial Fit-Out",
            "Delivery & Warranty"
        ].forEach(function (label) {
            var c = document.createElement("button");
            c.type = "button";
            c.className = "tiger-ai-chip";
            c.textContent = label;
            c.addEventListener("click", function () { handleSend(label); });
            chipsBar.appendChild(c);
        });

        var form = document.createElement("form");
        form.className = "tiger-ai-form";
        var input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Type a message, phone or email...";
        input.setAttribute("aria-label", "Type your message");
        var sendBtn = document.createElement("button");
        sendBtn.type = "submit";
        sendBtn.setAttribute("aria-label", "Send message");
        sendBtn.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i>';
        form.append(input, sendBtn);

        panel.append(head, leadBar, messages, chipsBar, form);

        function refreshLeadBar() {
            var l = sess.lead;
            var bits = [];
            if (l.name) bits.push("\u2713 " + l.name);
            if (l.phone) bits.push("\u2713 " + l.phone);
            if (l.email && l.email !== "Skipped") bits.push("\u2713 " + l.email);
            if (bits.length === 0) {
                leadBar.hidden = true;
                return;
            }
            leadBar.hidden = false;
            leadBar.textContent = "Quote Details Saved: " + bits.join("  \u00b7  ");
        }

        function renderMessageNode(msg) {
            var wrap = document.createElement("div");
            wrap.className = "tiger-ai-msg " + msg.role;

            var bubble = document.createElement("div");
            bubble.className = "tiger-ai-bubble";
            bubble.textContent = msg.text;
            wrap.appendChild(bubble);

            if (Array.isArray(msg.products) && msg.products.length) {
                var list = document.createElement("div");
                list.className = "tiger-ai-products";
                msg.products.forEach(function (p) {
                    var row = document.createElement("div");
                    row.className = "tiger-ai-prod-row";
                    var im = document.createElement("img");
                    im.src = p.image || "assets/images/prod-power-rack.jpg";
                    im.alt = p.name;
                    var info = document.createElement("div");
                    var nm = document.createElement("strong");
                    nm.textContent = p.name;
                    var pr = document.createElement("span");
                    pr.textContent = formatKSh(p.price);
                    info.append(nm, pr);

                    var wa = document.createElement("a");
                    wa.className = "tiger-ai-prod-wa";
                    wa.href = getWaUrl("Hello Tiger Gym, I'd like a quote for " + p.name + " (" + formatKSh(p.price) + ").");
                    wa.target = "_blank";
                    wa.rel = "noopener noreferrer";
                    wa.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';
                    wa.title = "Order on WhatsApp";

                    row.append(im, info, wa);
                    list.appendChild(row);
                });
                wrap.appendChild(list);
            }

            if (msg.catalogLink || msg.showWa) {
                var acts = document.createElement("div");
                acts.className = "tiger-ai-msg-actions";
                if (msg.catalogLink) {
                    var catA = document.createElement("a");
                    catA.href = "product";
                    catA.className = "tiger-ai-act-link";
                    catA.textContent = "Browse Catalog";
                    acts.appendChild(catA);
                }
                if (msg.showWa) {
                    var l = sess.lead;
                    var waMsg = msg.waSummary
                        ? ("Hello Tiger Gym! My name is " + (l.name || "a customer") +
                           (l.phone ? (", Phone: " + l.phone) : "") +
                           (l.email && l.email !== "Skipped" ? (", Email: " + l.email) : "") +
                           (l.interest ? (". Interested in: " + l.interest) : ". Looking for a gym equipment quote.") +
                           (l.city ? (" (Delivery: " + l.city + ")") : ""))
                        : ("Hello Tiger Gym Equipment Supplier, I'd like help with a gym equipment quote.");
                    var waA = document.createElement("a");
                    waA.href = getWaUrl(waMsg);
                    waA.target = "_blank";
                    waA.rel = "noopener noreferrer";
                    waA.className = "tiger-ai-act-wa";
                    waA.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> ' + (msg.waSummary ? "Continue on WhatsApp" : "Chat on WhatsApp");
                    acts.appendChild(waA);
                }
                wrap.appendChild(acts);
            }

            if (msg.time) {
                var tm = document.createElement("span");
                tm.className = "tiger-ai-time";
                tm.textContent = msg.time;
                wrap.appendChild(tm);
            }

            messages.appendChild(wrap);
            messages.scrollTop = messages.scrollHeight;
        }

        function showTyping() {
            var wrap = document.createElement("div");
            wrap.className = "tiger-ai-msg bot tiger-ai-typing-wrap";
            wrap.innerHTML = '<div class="tiger-ai-bubble tiger-ai-typing"><span></span><span></span><span></span></div>';
            messages.appendChild(wrap);
            messages.scrollTop = messages.scrollHeight;
            return wrap;
        }

        var busy = false;
        function handleSend(text) {
            var clean = String(text || "").trim();
            if (!clean || busy) return;
            busy = true;

            var userMsg = { role: "user", text: clean, time: nowTimeStr() };
            sess.messages.push(userMsg);
            renderMessageNode(userMsg);
            saveSession(sess);

            var typingEl = showTyping();
            var startedAt = Date.now();

            fetchSmartReply(clean, sess).then(function (reply) {
                var elapsed = Date.now() - startedAt;
                var delay = Math.max(0, 520 - elapsed); // realistic human-paced response
                setTimeout(function () {
                    if (typingEl && typingEl.parentNode) typingEl.remove();
                    var botMsg = {
                        role: "bot",
                        text: reply.text,
                        products: reply.products,
                        catalogLink: !!reply.catalogLink,
                        showWa: !!reply.showWa,
                        waSummary: !!reply.waSummary,
                        time: nowTimeStr()
                    };
                    sess.messages.push(botMsg);
                    renderMessageNode(botMsg);
                    refreshLeadBar();
                    saveSession(sess);
                    busy = false;
                }, delay);
            });
        }

        function hydrateConversation() {
            messages.replaceChildren();
            if (sess.messages.length === 0) {
                var welcomeMsg = { role: "bot", text: cfg.welcome, time: nowTimeStr() };
                sess.messages.push(welcomeMsg);
                saveSession(sess);
            }
            sess.messages.forEach(renderMessageNode);
            refreshLeadBar();
        }

        function setOpen(open) {
            panel.hidden = !open;
            launcher.setAttribute("aria-expanded", String(open));
            if (open) {
                if (messages.children.length === 0) hydrateConversation();
                input.focus();
            }
        }

        launcher.addEventListener("click", function () { setOpen(panel.hidden); });
        closeBtn.addEventListener("click", function () { setOpen(false); });
        resetBtn.addEventListener("click", function () {
            sess = createEmptySession();
            saveSession(sess);
            hydrateConversation();
            input.focus();
        });
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var val = input.value.trim();
            if (!val) return;
            input.value = "";
            handleSend(val);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !panel.hidden) setOpen(false);
        });

        document.body.append(panel, launcher);
    }

    document.addEventListener("DOMContentLoaded", mountChatbot);
})();
