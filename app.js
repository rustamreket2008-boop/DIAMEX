const catalogItems = [
  {
    id: "FF-110",
    name: "110 Алмаз",
    type: "Diamonds",
    region: "СНГ",
    price: "9.90 Сомон"
  },
  {
    id: "FF-341",
    name: "341 Алмаз",
    type: "Diamonds",
    region: "СНГ",
    price: "29.90 Сомон"
  },
  {
    id: "FF-572",
    name: "572 Алмаз",
    type: "Diamonds",
    region: "СНГ",
    price: "49.90 Сомон"
  },
  {
    id: "FF-1166",
    name: "1166 Алмаз",
    type: "Diamonds",
    region: "СНГ",
    price: "93.90 Сомон"
  },
  {
    id: "FF-2398",
    name: "2398 Алмаз",
    type: "Diamonds",
    region: "СНГ",
    price: "175.90 Сомон"
  },
  {
    id: "FF-6160",
    name: "6160 Алмаз",
    type: "Diamonds",
    region: "СНГ",
    price: "459.90 Сомон"
  },
  {
    id: "V-LIGHT",
    name: "Валчер Лайт",
    type: "Voucher",
    region: "СНГ",
    price: "5.90 Сомон"
  },
  {
    id: "V-WEEK",
    name: "Валчер Ҳафта",
    type: "Voucher",
    region: "СНГ",
    price: "17.90 Сомон"
  },
  {
    id: "V-MONTH",
    name: "Валчер Моҳ",
    type: "Voucher",
    region: "СНГ",
    price: "69.90 Сомон"
  }
];

const grid = document.getElementById("diamond-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const selectedInput = document.getElementById("selected-diamond");
const form = document.getElementById("inquiry-form");
const statusMsg = document.getElementById("form-status");
const directSendLinks = document.getElementById("direct-send-links");
const sendWaBtn = document.getElementById("send-wa-btn");
const sendTgBtn = document.getElementById("send-tg-btn");

function renderCatalog(filterType = "all") {
  const list = filterType === "all"
    ? catalogItems
    : catalogItems.filter((item) => item.type === filterType);

  grid.innerHTML = list.map((item) => `
    <article class="diamond-card">
      <div>
        <div class="diamond-top">
          <span class="cert">Free Fire ${item.region}</span>
          <span class="cert">${item.type === "Diamonds" ? "Алмаз" : "Ваучер"}</span>
        </div>
        <h3 class="diamond-title">${item.name}</h3>
        <ul class="specs">
          <li><strong>Регион:</strong> ${item.region} (бо ID)</li>
          <li><strong>Тасдиқ:</strong> Пас аз чеки Душанбе Сити</li>
        </ul>
      </div>
      <div>
        <div class="price">${item.price}</div>
        <button
          class="btn btn-outline select-btn"
          style="width:100%;margin-top:10px;"
          data-choice="${item.name} (${item.region}) — ${item.price}"
        >
          Интихоб ва партофтани ID
        </button>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedInput.value = btn.dataset.choice;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog(btn.dataset.type);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const playerId = document.getElementById("player-id").value.trim();
  const playerNick = document.getElementById("player-nick").value.trim() || "Нишон дода нашудааст";
  const choice = selectedInput.value.trim();
  const contactInfo = document.getElementById("contact-info").value.trim();
  const note = document.getElementById("message").value.trim();

  const text =
    `Салом DIAMEX! Фармоиши нав (СНГ):%0A` +
    `Баста: ${encodeURIComponent(choice)}%0A` +
    `ID: ${encodeURIComponent(playerId)}%0A` +
    `Ном/Ник: ${encodeURIComponent(playerNick)}%0A` +
    `Алоқа: ${encodeURIComponent(contactInfo)}%0A` +
    `Корт: 9762 0002 2849 7227 (Душанбе Сити)%0A` +
    (note ? `Эзоҳ/Мушкилот: ${encodeURIComponent(note)}%0A` : "") +
    `Чекро ҳозир мепартоям, пас аз тасдиқ алмазро гузаронед.`;

  sendWaBtn.href = `https://wa.me/992075753883?text=${text}`;
  sendTgBtn.href = `https://t.me/rustam_ez`;
  directSendLinks.style.display = "flex";

  statusMsg.textContent =
    `Дархост барои ID ${playerId} омода шуд! Тугмаи WhatsApp ё Telegram-ро пахш кунед ва чеки Душанбе Сити-ро фиристед.`;
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCatalog();
