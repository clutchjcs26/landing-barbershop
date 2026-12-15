const SERVICES = [
    { id: "fade", cat: "cabelo", catLabel: "Cabelo", name: "Fade Navalhado", price: 6500, duration: 40, desc: "Degradê limpo na navalha, contorno geométrico e finalização mate." },
    { id: "social", cat: "cabelo", catLabel: "Cabelo", name: "Corte Clássico / Executivo", price: 5500, duration: 35, desc: "Corte à tesoura e máquina adaptado ao formato do rosto." },
    { id: "contorno", cat: "cabelo", catLabel: "Cabelo", name: "Acabamento & Contorno", price: 3500, duration: 20, desc: "Limpeza rápida de linhas, nuca e perfil para manter o corte impecável." },
    { id: "barba", cat: "barba", catLabel: "Barba", name: "Barba Terapia (Toalha Quente)", price: 5000, duration: 30, desc: "Modelagem na navalha, vapor de toalha quente, óleo nutritivo e pós-barba." },
    { id: "barba-express", cat: "barba", catLabel: "Barba", name: "Barba Express", price: 3500, duration: 20, desc: "Alinhamento rápido com máquina e acabamento limpo na navalha." },
    { id: "combo-exec", cat: "combo", catLabel: "Combo VIP", name: "Combo Executivo (Fade + Barba)", price: 10500, duration: 65, desc: "Corte de assinatura + barba terapia completa com lavagem relaxante." },
    { id: "combo-vip", cat: "combo", catLabel: "Combo VIP", name: "Ritual Vértice Completo", price: 14500, duration: 85, desc: "Corte + barba terapia + máscara facial purificante + massagem capilar." },
    { id: "sobrancelha", cat: "barba", catLabel: "Detalhes", name: "Design de Sobrancelha Masculina", price: 2000, duration: 15, desc: "Limpeza natural mantendo o traço masculino equilibrado." },
];

const STAGE_ITEMS = [
    {
        serviceId: "fade",
        tag: "Mais pedido",
        title: "Fade Navalhado",
        desc: "Degradê limpo na navalha, contorno cirúrgico e finalização com pomada mate.",
        price: "6.500 Kz",
        duration: "40 min",
        accent: "#d4af68",
        glow: "rgba(212, 175, 104, 0.25)",
        image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=82",
    },
    {
        serviceId: "barba",
        tag: "Ritual clássico",
        title: "Barba Terapia",
        desc: "Toalha quente aromática, navalha de precisão e hidratação com óleo de argão.",
        price: "5.000 Kz",
        duration: "30 min",
        accent: "#c97b4b",
        glow: "rgba(201, 123, 75, 0.24)",
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=82",
    },
    {
        serviceId: "combo-exec",
        tag: "Melhor valor",
        title: "Combo Executivo",
        desc: "Fade navalhado + barba terapia + lavagem capilar num só ritual.",
        price: "10.500 Kz",
        duration: "65 min",
        accent: "#e5c37f",
        glow: "rgba(229, 195, 127, 0.25)",
        image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=82",
    },
    {
        serviceId: "combo-vip",
        tag: "Experiência completa",
        title: "Ritual Vértice VIP",
        desc: "Corte + barba terapia + máscara facial purificante + café expresso.",
        price: "14.500 Kz",
        duration: "85 min",
        accent: "#8fb996",
        glow: "rgba(143, 185, 150, 0.23)",
        image: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=82",
    },
];

const selectedIds = new Set(["fade"]);
let activeStage = 0;
let activeImgSlot = "a";
let activeFilter = "all";
let selectedTime = "11:00";

function formatKz(value) {
    return `${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} Kz`;
}

/* Interactive Hero Stage */
const stageCounter = document.getElementById("stage-counter");
const stageTag = document.getElementById("stage-tag");
const stageTitle = document.getElementById("stage-title");
const stageDesc = document.getElementById("stage-desc");
const stagePrice = document.getElementById("stage-price");
const stageDuration = document.getElementById("stage-duration");
const stageImgA = document.getElementById("stage-img-a");
const stageImgB = document.getElementById("stage-img-b");
const stageTabs = document.querySelectorAll(".stage-tab");
const stageSelectBtn = document.getElementById("stage-select-btn");

function setStage(index) {
    activeStage = index;
    const item = STAGE_ITEMS[index];
    document.documentElement.style.setProperty("--stage-accent", item.accent);
    document.documentElement.style.setProperty("--stage-glow", item.glow);

    stageCounter.textContent = `0${index + 1} / 0${STAGE_ITEMS.length}`;
    stageTag.textContent = item.tag;
    stageTitle.textContent = item.title;
    stageDesc.textContent = item.desc;
    stagePrice.textContent = item.price;
    stageDuration.textContent = item.duration;

    const current = activeImgSlot === "a" ? stageImgA : stageImgB;
    const next = activeImgSlot === "a" ? stageImgB : stageImgA;
    if (current.src !== item.image) {
        next.src = item.image;
        next.alt = item.title;
        next.removeAttribute("aria-hidden");
        next.classList.add("is-active");
        current.classList.remove("is-active");
        current.setAttribute("aria-hidden", "true");
        activeImgSlot = activeImgSlot === "a" ? "b" : "a";
    }

    stageTabs.forEach((btn, idx) => {
        const active = idx === index;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
    });
}

stageTabs.forEach((btn) => {
    btn.addEventListener("click", () => setStage(Number(btn.dataset.stage)));
});

stageSelectBtn.addEventListener("click", () => {
    const item = STAGE_ITEMS[activeStage];
    selectedIds.add(item.serviceId);
    renderServices();
    renderSelection();
    document.getElementById("marcar").scrollIntoView({ behavior: "smooth" });
});

/* Services & Live Booking Selection */
const servicesGrid = document.getElementById("services-grid");
const selectedList = document.getElementById("selected-list");
const totalPriceEl = document.getElementById("total-price");
const totalDurationEl = document.getElementById("total-duration");
const headerCountEl = document.getElementById("header-selection-count");

function renderServices() {
    servicesGrid.innerHTML = SERVICES.map((s) => {
        const isSelected = selectedIds.has(s.id);
        const isHidden = activeFilter !== "all" && s.cat !== activeFilter;
        return `
            <article class="service-item${isSelected ? " is-selected" : ""}${isHidden ? " is-hidden" : ""}">
                <div>
                    <span class="service-cat">${s.catLabel}</span>
                    <h3>${s.name}</h3>
                    <p>${s.desc}</p>
                </div>
                <div class="service-right">
                    <div>
                        <div class="service-price">${formatKz(s.price)}</div>
                        <div class="service-time">${s.duration} min</div>
                    </div>
                    <button type="button" class="toggle-service-btn" data-toggle-service="${s.id}">
                        ${isSelected ? "✓ Selecionado" : "+ Selecionar"}
                    </button>
                </div>
            </article>
        `;
    }).join("");

    servicesGrid.querySelectorAll("[data-toggle-service]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.toggleService;
            if (selectedIds.has(id)) selectedIds.delete(id);
            else selectedIds.add(id);
            renderServices();
            renderSelection();
        });
    });
}

function renderSelection() {
    const chosen = SERVICES.filter((s) => selectedIds.has(s.id));
    if (chosen.length === 0) {
        selectedList.innerHTML = "<li><span>Nenhum serviço selecionado — escolhe acima ou envia consulta geral.</span></li>";
        totalPriceEl.textContent = "0 Kz";
        totalDurationEl.textContent = "—";
        headerCountEl.hidden = true;
        return;
    }

    let totalKz = 0;
    let totalMin = 0;
    selectedList.innerHTML = chosen.map((s) => {
        totalKz += s.price;
        totalMin += s.duration;
        return `<li><span>${s.name} (${s.duration} min)</span><strong>${formatKz(s.price)}</strong></li>`;
    }).join("");

    totalPriceEl.textContent = formatKz(totalKz);
    totalDurationEl.textContent = `${totalMin} min`;
    headerCountEl.textContent = String(chosen.length);
    headerCountEl.hidden = false;
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach((b) => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", String(on));
        });
        renderServices();
    });
});

document.getElementById("clear-services").addEventListener("click", () => {
    selectedIds.clear();
    renderServices();
    renderSelection();
});

document.querySelectorAll("[data-pick-barber]").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.getElementById("barber-select").value = btn.dataset.pickBarber;
        document.getElementById("marcar").scrollIntoView({ behavior: "smooth" });
    });
});

document.querySelectorAll(".slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        selectedTime = btn.dataset.time;
        document.querySelectorAll(".slot-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
});

/* Booking Form -> WhatsApp */
const bookingForm = document.getElementById("booking-form");
const feedbackEl = document.getElementById("form-feedback");

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = bookingForm.elements.name.value.trim();
    const barber = bookingForm.elements.barber.value;
    const day = bookingForm.elements.day.value;
    const notes = bookingForm.elements.notes.value.trim();
    const chosen = SERVICES.filter((s) => selectedIds.has(s.id));

    feedbackEl.classList.remove("is-error");
    if (!name) {
        feedbackEl.textContent = "Por favor, indica o teu nome para confirmar a marcação.";
        feedbackEl.classList.add("is-error");
        bookingForm.elements.name.focus();
        return;
    }

    const totalKz = chosen.reduce((sum, s) => sum + s.price, 0);
    const servicesText = chosen.length
        ? chosen.map((s) => `• ${s.name} — ${formatKz(s.price)}`).join("\n")
        : "• A definir no atendimento";

    const msg = [
        "Olá Vértice Barbearia! Gostaria de confirmar uma marcação:",
        "",
        `Cliente: ${name}`,
        `Barbeiro: ${barber}`,
        `Dia / Hora: ${day} às ${selectedTime}`,
        "",
        "Serviços:",
        servicesText,
        chosen.length ? `\nTotal estimado: ${formatKz(totalKz)}` : "",
        notes ? `Observação: ${notes}` : "",
    ].filter(Boolean).join("\n");

    feedbackEl.textContent = "A abrir o WhatsApp com a tua marcação pronta...";
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* Mobile Drawer */
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");

function openDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
}

function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-visible");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 220);
}

menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

renderServices();
renderSelection();
setStage(0);
