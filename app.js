const items = [
  {
    id: "V-LIGHT",
    name: "Ваучер Лайт",
    category: "Voucher",
    period: "Намуди Light",
    note: "Дастрасии сабук ва зуд",
    price: "5.60 сомонӣ"
  },
  {
    id: "V-WEEK",
    name: "Ваучер Ҳафта",
    category: "Voucher",
    period: "7 рӯз",
    note: "Барои истифодаи ҳафтаина",
    price: "16.30 сомонӣ"
  },
  {
    id: "V-MONTH",
    name: "Ваучер Моҳона",
    category: "Voucher",
    period: "30 рӯз",
    note: "Барои истифодаи пурраи моҳона",
    price: "65 сомонӣ"
  },
  {
    id: "LVL-6",
    name: "Level 6",
    category: "Level Up",
    period: "Сатҳи 6",
    note: "Level Up / Пропуск",
    price: "5 сомонӣ"
  },
  {
    id: "LVL-10",
    name: "Level 10",
    category: "Level Up",
    period: "Сатҳи 10",
    note: "Level Up / Пропуск",
    price: "8 сомонӣ"
  },
  {
    id: "LVL-15",
    name: "Level 15",
    category: "Level Up",
    period: "Сатҳи 15",
    note: "Level Up / Пропуск",
    price: "8 сомонӣ"
  },
  {
    id: "LVL-20",
    name: "Level 20",
    category: "Level Up",
    period: "Сатҳи 20",
    note: "Level Up / Пропуск",
    price: "8 сомонӣ"
  },
  {
    id: "LVL-25",
    name: "Level 25",
    category: "Level Up",
    period: "Сатҳи 25",
    note: "Level Up / Пропуск",
    price: "8 сомонӣ"
  },
  {
    id: "LVL-30",
    name: "Level 30",
    category: "Level Up",
    period: "Сатҳи 30",
    note: "Level Up / Пропуск",
    price: "14 сомонӣ"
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

function renderItems(categoryFilter = "all") {
  const list = categoryFilter === "all"
    ? items
    : items.filter((item) => item.category === categoryFilter);

  grid.innerHTML = list.map((item) => `
    <article class="diamond-card">
      <div>
        <div class="diamond-top">
          <span class="cert">${item.category}</span>
          <span class="cert">${item.period}</span>
        </div>
        <h3 class="diamond-title">${item.name}</h3>
        <ul class="specs">
          <li><strong>Тавсиф:</strong> ${item.note}</li>
        </ul>
      </div>
      <div>
        <div class="price">${item.price}</div>
        <button
          class="btn btn-outline select-btn"
          style="width:100%;margin-top:10px;"
          data-info="${item.name} — ${item.price}"
        >
          Интихоб барои дархост
        </button>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedInput.value = btn.dataset.info;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderItems(btn.dataset.category);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const chosen = selectedInput.value.trim() || "Дархости умумӣ / Ёрӣ";
  const note = document.getElementById("message").value.trim();

  const text =
    `Салом DIAMEX!%0A` +
    `Ном: ${encodeURIComponent(name)}%0A` +
    `Алоқа: ${encodeURIComponent(phone)}%0A` +
    `Интихоб: ${encodeURIComponent(chosen)}%0A` +
    `Корт: 9762 0002 2849 7227 (Душанбе Сити)%0A` +
    (note ? `Матн/Мушкилот: ${encodeURIComponent(note)}` : "");

  sendWaBtn.href = `https://wa.me/992075753883?text=${text}`;
  sendTgBtn.href = `https://t.me/rustam_ez`;
  directSendLinks.style.display = "flex";

  statusMsg.textContent =
    `Паём омода шуд! Барои фиристодан ба WhatsApp ё Telegram тугмаи поёнро пахш кунед.`;
});

document.getElementById("year").textContent = new Date().getFullYear();
renderItems();
