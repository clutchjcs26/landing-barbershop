const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.max(1, Math.round(v)).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.max(1, Math.round(v)).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.max(5, Math.round(v)).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Vértice Barbearia — Grooming Club · Luanda",
        "brand.sub": "Grooming Club · Luanda",
        "nav.services": "Menu",
        "nav.barbers": "Mestres",
        "nav.club": "O Clube",
        "nav.book": "Marcar",
        "header.cta": "Reservar Cadeira ↗",
        "header.ctaMobile": "Reservar no WhatsApp",
        "hero.status": "Talatona & Miramar · Ter–Dom 09h–21h",
        "hero.title": '<span class="mask-line"><span class="mask-inner">A arte da lâmina,</span></span><span class="mask-line"><span class="mask-inner"><em>precisão em cada</em></span></span><span class="mask-line"><span class="mask-inner">detalhe do corte.</span></span>',
        "hero.lead": "Um clube masculino desenhado para quem exige fade cirúrgico, toalha quente aromática e pontualidade absoluta — com marcação em 30 segundos no WhatsApp.",
        "hero.ctaPrimary": "Reservar Cadeira",
        "hero.ctaSecondary": "Montar Ritual",
        "hero.scroll": "Scroll para explorar",
        "stage.add": "Adicionar ao ritual",
        "stage.t0": "Fade",
        "stage.t1": "Barba",
        "stage.t2": "Executivo",
        "stage.t3": "Ritual VIP",
        "marquee.text": "<span>FADE NAVALHADO DE PRECISÃO</span><i>✦</i><span>TOALHA QUENTE &amp; ÓLEO DE ARGÃO</span><i>✦</i><span>CAFÉ EXPRESSO DE CORTESIA</span><i>✦</i><span>HORA MARCADA SEM ESPERA</span><i>✦</i>",
        "menu.eyebrow": "Carta de Rituais · Seleção Direta",
        "menu.title": "Seleciona os serviços,<br><em>vê o total ao segundo.</em>",
        "menu.lead": "Toca em qualquer ritual para adicionar ou remover da tua marcação. O resumo vai pronto para o WhatsApp.",
        "summary.selected": "Ritual selecionado",
        "summary.total": "Total estimado",
        "summary.cta": "Confirmar no WhatsApp →",
        "manifesto.lines": '<span>SEM PRESSA.</span><span class="serif-line">Lâmina cirúrgica.</span><span>PRESENÇA IMPECÁVEL.</span>',
        "barbers.eyebrow": "Equipa Residente",
        "barbers.title": "Escolhe o teu <em>Master Barber.</em>",
        "barbers.lead": "Clica num especialista para o pré-selecionar automaticamente na tua reserva.",
        "club.eyebrow": "O Espaço · Talatona",
        "club.title": "Mais do que um corte.<br><em>A tua pausa da semana.</em>",
        "club.p1": "Poltronas em pele italiana, iluminação quente, jazz suave e espresso moído na hora. Cada marcação tem tempo reservado sem filas nem ruído.",
        "club.m1": "Avaliação clientes",
        "club.m2": "Tempo de espera",
        "club.m3": "Esterilizado",
        "book.eyebrow": "Reserva Direta · WhatsApp",
        "book.title": "Garante a tua cadeira <em>em segundos.</em>",
        "book.lead": "O teu ritual e total já estão calculados. Escolhe dia, hora e barbeiro para abrir a confirmação pronta no WhatsApp.",
        "ticket.label": "RESUMO DO RITUAL",
        "form.kicker": "MARCAÇÃO VIP",
        "form.heading": "Os teus dados",
        "form.nameLabel": "O teu nome",
        "form.namePlaceholder": "Ex.: Carlos Manuel",
        "form.barberLabel": "Master Barber",
        "form.anyBarber": "Qualquer disponível",
        "form.dayLabel": "Dia preferido",
        "form.today": "Hoje",
        "form.tomorrow": "Amanhã",
        "form.friday": "Sexta-feira",
        "form.saturday": "Sábado",
        "form.timeLabel": "Horário preferido",
        "form.submit": "Confirmar Marcação no WhatsApp",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        svcSingular: "serviço",
        svcPlural: "serviços",
        toastAdded: "adicionado ao ritual",
        toastBarber: "selecionado para a reserva",
        errName: "Indica o teu nome para confirmar a marcação.",
        errEmpty: "Seleciona pelo menos 1 serviço na carta acima.",
        okWa: "A abrir o WhatsApp com o teu ritual pronto...",
        waHead: "Olá Vértice Barbearia! Quero confirmar esta marcação:",
        waName: "Cliente",
        waBarber: "Barbeiro",
        waWhen: "Horário",
        waItems: "Ritual",
        waTotal: "Total estimado",
    },
    en: {
        pageTitle: "Vértice Barbershop — Gentlemen's Grooming Club",
        "brand.sub": "Grooming Club · Luanda",
        "nav.services": "Menu",
        "nav.barbers": "Masters",
        "nav.club": "The Club",
        "nav.book": "Book",
        "header.cta": "Reserve Chair ↗",
        "header.ctaMobile": "Book on WhatsApp",
        "hero.status": "Talatona & Miramar · Tue–Sun 09:00–21:00",
        "hero.title": '<span class="mask-line"><span class="mask-inner">The craft of steel,</span></span><span class="mask-line"><span class="mask-inner"><em>precision in every</em></span></span><span class="mask-line"><span class="mask-inner">millimeter cut.</span></span>',
        "hero.lead": "A private gentlemen's grooming club built for sharp skin fades, aromatic hot-towel rituals, and zero waiting — bookable in 30 seconds via WhatsApp.",
        "hero.ctaPrimary": "Reserve Chair",
        "hero.ctaSecondary": "Build Ritual",
        "hero.scroll": "Scroll to explore",
        "stage.add": "Add to ritual",
        "stage.t0": "Fade",
        "stage.t1": "Beard",
        "stage.t2": "Executive",
        "stage.t3": "VIP Ritual",
        "marquee.text": "<span>SURGICAL RAZOR FADE</span><i>✦</i><span>HOT TOWEL &amp; ARGAN OIL</span><i>✦</i><span>COMPLIMENTARY ESPRESSO</span><i>✦</i><span>ZERO-WAIT APPOINTMENTS</span><i>✦</i>",
        "menu.eyebrow": "Ritual Ledger · Live Selection",
        "menu.title": "Select your services,<br><em>see the total live.</em>",
        "menu.lead": "Tap any ritual to add or remove it from your booking. Your summary opens ready to send on WhatsApp.",
        "summary.selected": "Selected ritual",
        "summary.total": "Estimated total",
        "summary.cta": "Confirm on WhatsApp →",
        "manifesto.lines": '<span>NO RUSH.</span><span class="serif-line">Surgical precision.</span><span>UNMISTAKABLE PRESENCE.</span>',
        "barbers.eyebrow": "Resident Craftsmen",
        "barbers.title": "Choose your <em>Master Barber.</em>",
        "barbers.lead": "Tap a specialist below to pre-select them automatically for your appointment.",
        "club.eyebrow": "The Club · Talatona",
        "club.title": "More than a haircut.<br><em>Your weekly reset.</em>",
        "club.p1": "Italian leather chairs, warm lighting, low-fi jazz, and freshly pulled espresso. Every slot is reserved with zero queues and zero noise.",
        "club.m1": "Client rating",
        "club.m2": "Wait time",
        "club.m3": "Sterilized tools",
        "book.eyebrow": "Direct Booking · WhatsApp",
        "book.title": "Lock your chair <em>in seconds.</em>",
        "book.lead": "Your ritual and estimated total are ready. Pick your preferred barber, day, and time to confirm directly on WhatsApp.",
        "ticket.label": "RITUAL SUMMARY",
        "form.kicker": "VIP BOOKING",
        "form.heading": "Your details",
        "form.nameLabel": "Your name",
        "form.namePlaceholder": "e.g., David Silva",
        "form.barberLabel": "Master Barber",
        "form.anyBarber": "Any available",
        "form.dayLabel": "Preferred day",
        "form.today": "Today",
        "form.tomorrow": "Tomorrow",
        "form.friday": "Friday",
        "form.saturday": "Saturday",
        "form.timeLabel": "Preferred time",
        "form.submit": "Confirm Booking on WhatsApp",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        svcSingular: "service",
        svcPlural: "services",
        toastAdded: "added to your ritual",
        toastBarber: "selected for your booking",
        errName: "Please enter your name to confirm your appointment.",
        errEmpty: "Select at least 1 service from the ledger above.",
        okWa: "Opening WhatsApp with your booking ready...",
        waHead: "Hi Vértice Barbershop! I'd like to confirm this booking:",
        waName: "Client",
        waBarber: "Barber",
        waWhen: "Slot",
        waItems: "Ritual",
        waTotal: "Estimated total",
    },
};

const HERO_UNIVERSES = [
    { id: "fade", word: "PRECISÃO", edge: "#0b0907", center: "#3c2714", accent: "#d4af68", glow: "rgba(212,175,104,0.34)", priceAoa: 6500, dur: "40 min", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=82", pt: { idx: "01 / 04 — ASSINATURA", tag: "Mais pedido", title: "Fade Navalhado", desc: "Degradê limpo na navalha, contorno cirúrgico e finalização com pomada mate." }, en: { idx: "01 / 04 — SIGNATURE", tag: "Most requested", title: "Razor Skin Fade", desc: "Clean razor fade, sharp contours, and refined matte styling." } },
    { id: "barba", word: "TERAPIA", edge: "#100907", center: "#4a2417", accent: "#d9895b", glow: "rgba(217,137,91,0.34)", priceAoa: 5000, dur: "30 min", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=82", pt: { idx: "02 / 04 — RITUAL", tag: "Toalha quente", title: "Barba Terapia", desc: "Toalha quente aromática, navalha de precisão e hidratação com óleo de argão." }, en: { idx: "02 / 04 — RITUAL", tag: "Hot towel", title: "Beard Therapy", desc: "Aromatic hot towel, straight-razor sculpt, and argan oil conditioning." } },
    { id: "combo-exec", word: "EXECUTIVO", edge: "#0c0a08", center: "#362b1b", accent: "#e5c37f", glow: "rgba(229,195,127,0.34)", priceAoa: 10500, dur: "65 min", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=82", pt: { idx: "03 / 04 — COMBO", tag: "Melhor valor", title: "Combo Executivo", desc: "Fade navalhado + barba terapia + lavagem capilar revigorante num só ritual." }, en: { idx: "03 / 04 — COMBO", tag: "Best value", title: "Executive Combo", desc: "Razor skin fade + hot-towel beard therapy + wash in one seamless session." } },
    { id: "combo-vip", word: "VÉRTICE", edge: "#070d0a", center: "#1a3428", accent: "#8fc4a0", glow: "rgba(143,196,160,0.32)", priceAoa: 14500, dur: "85 min", img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=82", pt: { idx: "04 / 04 — CLUBE VIP", tag: "Experiência total", title: "Ritual Vértice VIP", desc: "Corte + barba terapia + máscara facial purificante + café expresso artesanal." }, en: { idx: "04 / 04 — VIP CLUB", tag: "Full experience", title: "Vértice VIP Ritual", desc: "Cut + beard therapy + purifying black mask + artisanal espresso." } },
];

const SERVICES = [
    { id: "fade", num: "01", priceAoa: 6500, dur: "40 min", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80", pt: { name: "Fade Navalhado", desc: "Degradê cirúrgico na navalha, contorno limpo e finalização mate." }, en: { name: "Razor Skin Fade", desc: "Surgical razor skin fade, crisp line-up, and matte finish." } },
    { id: "barba", num: "02", priceAoa: 5000, dur: "30 min", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80", pt: { name: "Barba Terapia", desc: "Toalha quente com eucalipto, alinhamento na navalha e óleo de argão." }, en: { name: "Hot-Towel Beard Therapy", desc: "Eucalyptus hot towel, straight-razor sculpt, and argan oil." } },
    { id: "combo-exec", num: "03", priceAoa: 10500, dur: "65 min", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80", pt: { name: "Combo Executivo", desc: "Fade navalhado + barba terapia + lavagem capilar de cortesia." }, en: { name: "Executive Combo", desc: "Skin fade + hot-towel beard therapy + revitalizing wash." } },
    { id: "combo-vip", num: "04", priceAoa: 14500, dur: "85 min", img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80", pt: { name: "Ritual Vértice VIP", desc: "Corte + barba + máscara purificante + massagem craniana + expresso." }, en: { name: "Vértice VIP Ritual", desc: "Cut + beard + purifying mask + scalp massage + espresso." } },
    { id: "sobrancelha", num: "05", priceAoa: 2500, dur: "15 min", img: "https://images.unsplash.com/photo-1595475884562-073c30d45670?auto=format&fit=crop&w=900&q=80", pt: { name: "Design de Sobrancelha", desc: "Limpeza natural e simetria masculina na navalha." }, en: { name: "Eyebrow Sculpt", desc: "Natural razor clean-up for balanced masculine framing." } },
    { id: "camuflagem", num: "06", priceAoa: 7500, dur: "35 min", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80", pt: { name: "Camuflagem de Fios Brancos", desc: "Tonalização subtil de aspeto natural para cabelo ou barba." }, en: { name: "Grey Blending", desc: "Subtle, natural-looking tone blending for hair or beard." } },
];

const BARBERS = [
    { name: "Mateus Kiala", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80", pt: { role: "Master Barber · Fundador", spec: "Especialista em fade navalhado e tesoura clássica." }, en: { role: "Master Barber · Founder", spec: "Specialist in razor skin fades and classic scissor cuts." } },
    { name: "Daniel Tavares", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80", pt: { role: "Barbeiro Sénior", spec: "Mestre em barba terapia com toalha quente e visagismo." }, en: { role: "Senior Barber", spec: "Master of hot-towel beard therapy and facial framing." } },
    { name: "Bruno Domingos", img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80", pt: { role: "Especialista em Degradê", spec: "Precisão geométrica em taper fade e acabamento limpo." }, en: { role: "Fade Specialist", spec: "Geometric precision in taper fades and sharp line-ups." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let slideSlot = "a";
let selectedIds = new Set(["fade"]);
let pickedBarber = "";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa) {
    const c = CURRENCIES[currentCur];
    return c.fmt(aoa * c.rate);
}

const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
}

/* Hero Universe */
const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const u = HERO_UNIVERSES[idx];
    const copy = u[currentLang];
    rootEl.style.setProperty("--hero-edge", u.edge);
    rootEl.style.setProperty("--hero-center", u.center);
    rootEl.style.setProperty("--accent", u.accent);
    rootEl.style.setProperty("--accent-glow", u.glow);

    if (animate && giantWordEl.textContent !== u.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = u.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = u.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-tag").textContent = copy.tag;
    document.getElementById("dossier-dur").textContent = u.dur;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-price").textContent = formatPrice(u.priceAoa);

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && cur.src !== u.img) {
        next.classList.remove("is-exiting", "is-active");
        next.src = u.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = u.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => {
        b.classList.toggle("is-active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
    });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % HERO_UNIVERSES.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));
document.getElementById("dossier-add").addEventListener("click", () => {
    const u = HERO_UNIVERSES[currentStage];
    selectedIds.add(u.id);
    renderLedger();
    showToast(`${u[currentLang].title} — ${TRANSLATIONS[currentLang].toastAdded}`);
});

/* Service Ledger */
const ledgerEl = document.getElementById("service-ledger");
const previewFrame = document.getElementById("ledger-preview-frame");
const previewImg = document.getElementById("ledger-preview-img");
function updateLedgerPreview(svc) {
    if (previewImg.src !== svc.img) {
        previewFrame.classList.add("is-swapping");
        setTimeout(() => { previewImg.src = svc.img; previewImg.alt = svc[currentLang].name; previewFrame.classList.remove("is-swapping"); }, 130);
    }
    document.getElementById("ledger-preview-num").textContent = svc.num;
    document.getElementById("ledger-preview-dur").textContent = svc.dur;
}
function renderLedger() {
    const dict = TRANSLATIONS[currentLang];
    ledgerEl.innerHTML = SERVICES.map((s) => {
        const sel = selectedIds.has(s.id);
        return `
            <button type="button" class="service-row${sel ? " is-selected" : ""}" data-id="${s.id}" aria-pressed="${sel}" data-cursor="${sel ? "✓" : "+"}">
                <span class="s-num">${s.num}</span>
                <span class="s-main">
                    <h3>${s[currentLang].name}</h3>
                    <p>${s[currentLang].desc}</p>
                </span>
                <span class="s-right">
                    <span class="s-price-col">
                        <strong class="s-price">${formatPrice(s.priceAoa)}</strong>
                        <span class="s-dur">${s.dur}</span>
                    </span>
                    <span class="s-check" aria-hidden="true">${sel ? "✓" : "+"}</span>
                </span>
            </button>
        `;
    }).join("");

    ledgerEl.querySelectorAll(".service-row").forEach((row) => {
        const svc = SERVICES.find((x) => x.id === row.dataset.id);
        row.addEventListener("mouseenter", () => updateLedgerPreview(svc));
        row.addEventListener("click", () => {
            if (selectedIds.has(svc.id)) selectedIds.delete(svc.id);
            else selectedIds.add(svc.id);
            updateLedgerPreview(svc);
            renderLedger();
        });
    });

    const chosen = SERVICES.filter((s) => selectedIds.has(s.id));
    const totalAoa = chosen.reduce((acc, s) => acc + s.priceAoa, 0);
    document.getElementById("summary-count").textContent = `${chosen.length} ${chosen.length === 1 ? dict.svcSingular : dict.svcPlural}`;
    document.getElementById("summary-total").textContent = formatPrice(totalAoa);
    document.getElementById("ticket-total").textContent = formatPrice(totalAoa);
    document.getElementById("ticket-list").innerHTML = chosen.length
        ? chosen.map((s) => `<li><span>${s[currentLang].name} (${s.dur})</span><strong>${formatPrice(s.priceAoa)}</strong></li>`).join("")
        : `<li><span>${dict.errEmpty}</span></li>`;
    bindCursorTargets();
}

/* Master Barbers */
const mastersGrid = document.getElementById("masters-grid");
function renderBarbers() {
    mastersGrid.innerHTML = BARBERS.map((b) => `
        <button type="button" class="master-card${pickedBarber === b.name ? " is-picked" : ""}" data-barber="${b.name}" data-cursor="ESCOLHER">
            <div class="master-photo"><img src="${b.img}" alt="${b.name}" loading="lazy"></div>
            <div class="master-info">
                <span class="master-role">${b[currentLang].role}</span>
                <h3>${b.name}</h3>
                <p>${b[currentLang].spec}</p>
            </div>
        </button>
    `).join("");

    mastersGrid.querySelectorAll(".master-card").forEach((card) => {
        card.addEventListener("click", () => {
            pickedBarber = card.dataset.barber;
            document.getElementById("b-barber").value = pickedBarber;
            renderBarbers();
            showToast(`${pickedBarber} — ${TRANSLATIONS[currentLang].toastBarber}`);
        });
    });
    bindCursorTargets();
}

/* Language & Currency */
const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) {
    if (!CURRENCIES[cur]) return;
    currentCur = cur;
    curDesktop.value = cur;
    curMobile.value = cur;
    setUniverse(currentStage, false);
    renderLedger();
}
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    setUniverse(currentStage, false);
    renderLedger();
    renderBarbers();
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

/* Booking Form -> WhatsApp */
const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = bookingForm.elements.name.value.trim();
    const chosen = SERVICES.filter((s) => selectedIds.has(s.id));
    formStatus.classList.remove("is-error");
    if (!name) { formStatus.textContent = dict.errName; formStatus.classList.add("is-error"); return; }
    if (!chosen.length) { formStatus.textContent = dict.errEmpty; formStatus.classList.add("is-error"); return; }
    const totalAoa = chosen.reduce((a, s) => a + s.priceAoa, 0);
    const itemsText = chosen.map((s) => `• ${s[currentLang].name} (${formatPrice(s.priceAoa)})`).join("\n");
    const msg = `${dict.waHead}\n\n${dict.waName}: ${name}\n${dict.waBarber}: ${bookingForm.elements.barber.value}\n${dict.waWhen}: ${bookingForm.elements.day.value} · ${bookingForm.elements.time.value}\n\n${dict.waItems}:\n${itemsText}\n\n${dict.waTotal}: ${formatPrice(totalAoa)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* Scroll, Parallax, Cursor & Drawer */
const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealUpToTarget(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });

if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => { if (mobileDrawer.classList.contains("is-open")) closeDrawer(); revealUpToTarget(l.getAttribute("href")); }));
window.addEventListener("hashchange", () => revealUpToTarget(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
}
function bindCursorTargets() {
    if (!finePointer) return;
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = "1";
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealUpToTarget(href);
            const target = document.querySelector(href);
            if (target) {
                history.replaceState(null, "", href);
                requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
            }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
bindCursorTargets();
startAuto();
