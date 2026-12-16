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
        "hero.title": '<span class="mask-line"><span class="mask-inner">A arte da lâmina,</span></span><span class="mask-line"><span class="mask-inner"><em>precisão absoluta.</em></span></span>',
        "hero.lead": "Um clube masculino desenhado para quem exige fade cirúrgico, toalha quente aromática e pontualidade — marcação direta em 30s no WhatsApp.",
        "hero.ctaPrimary": "Reservar Cadeira",
        "stage.t0": "Fade Navalhado",
        "stage.t1": "Barba Terapia",
        "stage.t2": "Combo Executivo",
        "stage.t3": "Ritual Vértice VIP",
        "menu.eyebrow": "Carta de Rituais · Seleção Múltipla",
        "menu.title": "Constrói o teu ritual,<br><em>o total soma ao toque.</em>",
        "menu.lead": "Toca em cada serviço para adicionar ou remover da tua sessão. A barra de reserva atualiza automaticamente.",
        "summary.cta": "Confirmar Ritual →",
        "barbers.eyebrow": "Equipa Residente",
        "barbers.title": "Escolhe o teu <em>Master Barber.</em>",
        "barbers.lead": "Clica num especialista para o pré-selecionar automaticamente na tua reserva.",
        "club.eyebrow": "O Espaço · Talatona & Miramar",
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
        "hero.title": '<span class="mask-line"><span class="mask-inner">The craft of steel,</span></span><span class="mask-line"><span class="mask-inner"><em>surgical precision.</em></span></span>',
        "hero.lead": "A private gentlemen's grooming club for razor skin fades, aromatic hot-towel rituals, and zero waiting — bookable in 30s on WhatsApp.",
        "hero.ctaPrimary": "Reserve Chair",
        "stage.t0": "Razor Skin Fade",
        "stage.t1": "Beard Therapy",
        "stage.t2": "Executive Combo",
        "stage.t3": "Vértice VIP Ritual",
        "menu.eyebrow": "Ritual Ledger · Multi-Select",
        "menu.title": "Build your ritual,<br><em>see the total live.</em>",
        "menu.lead": "Tap any service to add or remove it from your appointment. Your booking bar updates instantly.",
        "summary.cta": "Confirm Ritual →",
        "barbers.eyebrow": "Resident Craftsmen",
        "barbers.title": "Choose your <em>Master Barber.</em>",
        "barbers.lead": "Tap a specialist below to pre-select them automatically for your appointment.",
        "club.eyebrow": "The Club · Talatona & Miramar",
        "club.title": "More than a haircut.<br><em>Your weekly reset.</em>",
        "club.p1": "Italian leather chairs, warm lighting, low-fi jazz, and freshly pulled espresso. Every slot is reserved with zero queues.",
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

const POSTER_SCENES = [
    { id: "fade", priceAoa: 6500, img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1600&q=85", pt: { kicker: "01 / 04 · MAIS PEDIDO · 40 MIN", title: "Fade Navalhado", desc: "Degradê limpo na navalha, contorno cirúrgico e finalização mate com hora marcada." }, en: { kicker: "01 / 04 · MOST REQUESTED · 40 MIN", title: "Razor Skin Fade", desc: "Clean razor skin fade, sharp line-up, and matte finish with zero waiting." } },
    { id: "barba", priceAoa: 5000, img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=85", pt: { kicker: "02 / 04 · RITUAL CLÁSSICO · 30 MIN", title: "Barba Terapia", desc: "Toalha quente com eucalipto, alinhamento na navalha e hidratação com óleo de argão." }, en: { kicker: "02 / 04 · CLASSIC RITUAL · 30 MIN", title: "Beard Therapy", desc: "Eucalyptus hot towel, straight-razor sculpt, and pure argan oil conditioning." } },
    { id: "combo-exec", priceAoa: 10500, img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=85", pt: { kicker: "03 / 04 · MELHOR VALOR · 65 MIN", title: "Combo Executivo", desc: "Fade navalhado + barba terapia + lavagem capilar revigorante numa sessão." }, en: { kicker: "03 / 04 · BEST VALUE · 65 MIN", title: "Executive Combo", desc: "Razor skin fade + hot-towel beard therapy + revitalizing wash in one session." } },
    { id: "combo-vip", priceAoa: 14500, img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1600&q=85", pt: { kicker: "04 / 04 · CLUBE VIP · 85 MIN", title: "Ritual Vértice VIP", desc: "Corte + barba + máscara purificante + massagem craniana + café expresso." }, en: { kicker: "04 / 04 · VIP CLUB · 85 MIN", title: "Vértice VIP Ritual", desc: "Cut + beard + purifying black mask + scalp massage + artisanal espresso." } },
];

const SERVICES = [
    { id: "fade", num: "01", priceAoa: 6500, dur: "40 min", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=400&q=75", pt: { name: "Fade Navalhado", desc: "Degradê cirúrgico na navalha, contorno limpo e finalização mate." }, en: { name: "Razor Skin Fade", desc: "Surgical razor skin fade, crisp line-up, and matte finish." } },
    { id: "barba", num: "02", priceAoa: 5000, dur: "30 min", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=75", pt: { name: "Barba Terapia", desc: "Toalha quente com eucalipto, alinhamento na navalha e óleo de argão." }, en: { name: "Hot-Towel Beard Therapy", desc: "Eucalyptus hot towel, straight-razor sculpt, and argan oil." } },
    { id: "combo-exec", num: "03", priceAoa: 10500, dur: "65 min", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=400&q=75", pt: { name: "Combo Executivo", desc: "Fade navalhado + barba terapia + lavagem capilar de cortesia." }, en: { name: "Executive Combo", desc: "Skin fade + hot-towel beard therapy + revitalizing wash." } },
    { id: "combo-vip", num: "04", priceAoa: 14500, dur: "85 min", img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=400&q=75", pt: { name: "Ritual Vértice VIP", desc: "Corte + barba + máscara purificante + massagem craniana + expresso." }, en: { name: "Vértice VIP Ritual", desc: "Cut + beard + purifying mask + scalp massage + espresso." } },
    { id: "sobrancelha", num: "05", priceAoa: 2500, dur: "15 min", img: "https://images.unsplash.com/photo-1595475884562-073c30d45670?auto=format&fit=crop&w=400&q=75", pt: { name: "Design de Sobrancelha", desc: "Limpeza natural e simetria masculina na navalha." }, en: { name: "Eyebrow Sculpt", desc: "Natural razor clean-up for balanced masculine framing." } },
    { id: "camuflagem", num: "06", priceAoa: 7500, dur: "35 min", img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=400&q=75", pt: { name: "Camuflagem de Fios Brancos", desc: "Tonalização subtil de aspeto natural para cabelo ou barba." }, en: { name: "Grey Blending", desc: "Subtle, natural-looking tone blending for hair or beard." } },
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
let posterSlot = "a";
let selectedIds = new Set(["fade"]);
let pickedBarber = "";
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }

const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400); }

/* Poster Scene Switcher */
function setScene(idx, animate = true) {
    currentStage = idx;
    const sc = POSTER_SCENES[idx];
    const copy = sc[currentLang];
    document.getElementById("poster-kicker").textContent = copy.kicker;
    document.getElementById("poster-desc").textContent = copy.desc;
    document.getElementById("poster-add-label").textContent = `+ ${copy.title} · ${formatPrice(sc.priceAoa)}`;

    document.querySelectorAll("[data-stage-price]").forEach((el) => {
        const i = Number(el.dataset.stagePrice);
        el.textContent = formatPrice(POSTER_SCENES[i].priceAoa);
    });

    const cur = posterSlot === "a" ? document.getElementById("poster-img-a") : document.getElementById("poster-img-b");
    const next = posterSlot === "a" ? document.getElementById("poster-img-b") : document.getElementById("poster-img-a");
    if (animate && cur.src !== sc.img) {
        next.src = sc.img;
        cur.classList.remove("is-active");
        next.classList.add("is-active");
        posterSlot = posterSlot === "a" ? "b" : "a";
    } else { cur.src = sc.img; }

    document.querySelectorAll(".v-ritual").forEach((b, i) => {
        b.classList.toggle("is-active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
    });
}
document.querySelectorAll(".v-ritual").forEach((b) => b.addEventListener("click", () => setScene(Number(b.dataset.stage), true)));
document.getElementById("poster-quick-add").addEventListener("click", () => {
    const sc = POSTER_SCENES[currentStage];
    selectedIds.add(sc.id);
    renderLedger();
    showToast(`${sc[currentLang].title} — ${TRANSLATIONS[currentLang].toastAdded}`);
});

/* Full-Width Service Ledger */
const ledgerEl = document.getElementById("service-ledger");
function renderLedger() {
    const dict = TRANSLATIONS[currentLang];
    ledgerEl.innerHTML = SERVICES.map((s) => {
        const sel = selectedIds.has(s.id);
        return `
            <button type="button" class="service-row${sel ? " is-selected" : ""}" data-id="${s.id}" aria-pressed="${sel}" data-cursor="${sel ? "✓" : "+"}">
                <span class="s-num">${s.num}</span>
                <img class="s-thumb" src="${s.img}" alt="${s[currentLang].name}" loading="lazy">
                <span class="s-main"><h3>${s[currentLang].name}</h3><p>${s[currentLang].desc}</p></span>
                <span class="s-right">
                    <span class="s-price-col"><strong class="s-price">${formatPrice(s.priceAoa)}</strong><span class="s-dur">${s.dur}</span></span>
                    <span class="s-check" aria-hidden="true">${sel ? "✓" : "+"}</span>
                </span>
            </button>
        `;
    }).join("");

    ledgerEl.querySelectorAll(".service-row").forEach((row) => {
        row.addEventListener("click", () => {
            const id = row.dataset.id;
            if (selectedIds.has(id)) selectedIds.delete(id);
            else selectedIds.add(id);
            renderLedger();
            if (window.gsap && !reducedMotion) {
                gsap.fromTo("#summary-total", { scale: 1.18 }, { scale: 1, duration: 0.36, ease: "back.out(2)" });
            }
        });
    });

    const chosen = SERVICES.filter((s) => selectedIds.has(s.id));
    const c = CURRENCIES[currentCur];
    const totalConverted = chosen.reduce((acc, s) => acc + Math.round(s.priceAoa * c.rate), 0);
    const totalText = c.fmt(totalConverted);
    document.getElementById("summary-count").textContent = `${chosen.length} ${chosen.length === 1 ? dict.svcSingular : dict.svcPlural}`;
    document.getElementById("summary-total").textContent = totalText;
    document.getElementById("ticket-total").textContent = totalText;
    document.getElementById("ticket-list").innerHTML = chosen.length
        ? chosen.map((s) => `<li><span>${s[currentLang].name} (${s.dur})</span><strong>${formatPrice(s.priceAoa)}</strong></li>`).join("")
        : `<li><span>${dict.errEmpty}</span></li>`;
    if (typeof updateFloatingBar === "function") updateFloatingBar();
    bindCursorTargets();
}

const mastersGrid = document.getElementById("masters-grid");
function renderBarbers() {
    const pickCursor = currentLang === "en" ? "SELECT" : "ESCOLHER";
    mastersGrid.innerHTML = BARBERS.map((b) => `
        <button type="button" class="master-card${pickedBarber === b.name ? " is-picked" : ""}" data-barber="${b.name}" data-cursor="${pickCursor}">
            <div class="master-photo"><img src="${b.img}" alt="${b.name}" loading="lazy"></div>
            <div class="master-info"><span class="master-role">${b[currentLang].role}</span><h3>${b.name}</h3><p>${b[currentLang].spec}</p></div>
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

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setScene(currentStage, false); renderLedger(); }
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
    setScene(currentStage, false);
    renderLedger();
    renderBarbers();
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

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
    const c = CURRENCIES[currentCur];
    const totalConverted = chosen.reduce((a, s) => a + Math.round(s.priceAoa * c.rate), 0);
    const itemsText = chosen.map((s) => `• ${s[currentLang].name} (${formatPrice(s.priceAoa)})`).join("\n");
    const msg = `${dict.waHead}\n\n${dict.waName}: ${name}\n${dict.waBarber}: ${bookingForm.elements.barber.value}\n${dict.waWhen}: ${bookingForm.elements.day.value} · ${bookingForm.elements.time.value}\n\n${dict.waItems}:\n${itemsText}\n\n${dict.waTotal}: ${c.fmt(totalConverted)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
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
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
const floatingBar = document.getElementById("floating-ritual-bar");
const bookingSec = document.getElementById("marcar");
function updateFloatingBar() {
    if (!floatingBar) return;
    const pastHero = window.scrollY > Math.min(340, window.innerHeight * 0.45);
    const inOrPastBooking = bookingSec ? bookingSec.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
    floatingBar.classList.toggle("is-shown", pastHero && !inOrPastBooking && selectedIds.size > 0);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    updateFloatingBar();
    revealInView();
}, { passive: true });
updateFloatingBar();
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealUpToTarget(window.location.hash));

const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        const overFormControl = e.target && e.target.closest && e.target.closest("select, input, textarea");
        if (overFormControl) {
            cursorEl.classList.remove("is-expanded");
            cursorLabel.textContent = "";
        }
        cursorEl.classList.add("is-visible");
    });
    document.addEventListener("focusin", (e) => {
        if (e.target && e.target.matches && e.target.matches("select, input, textarea")) {
            cursorEl.classList.remove("is-expanded");
            cursorLabel.textContent = "";
        }
    });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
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
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
bindCursorTargets();

/* GSAP + ScrollTrigger + Lenis Noir Motion Engine */
(function initVerticeMotion() {
    if (reducedMotion || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) lenis.scrollTo(0, { duration: 0.9 });
                else window.scrollTo({ top: 0, behavior: "smooth" });
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealUpToTarget(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 0.9 }); history.replaceState(null, "", hash); }
            }
        });
    });

    gsap.to(".poster-img", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.8 },
    });

    const clubFrame = document.getElementById("club-wide-frame");
    if (clubFrame) {
        gsap.fromTo(clubFrame, { clipPath: "inset(10% 4% 10% 4%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: clubFrame, start: "top 88%", end: "top 30%", scrub: 0.8 },
        });
        gsap.fromTo(clubFrame.querySelector("img"), { yPercent: -8 }, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: clubFrame, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
    }

    document.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count) || 100;
        const suffix = el.dataset.suffix || "";
        const obj = { n: 0 };
        ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => gsap.to(obj, { n: end, duration: 1.1, ease: "power3.out", onUpdate: () => { el.textContent = `${Math.round(obj.n)}${suffix}`; } }),
        });
    });
})();
