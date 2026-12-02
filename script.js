const bikes = [
  {
    id:  1,
    name: "Urban Flow 1",
    type: "city",
    category: "Городской",
    price: 28900,
    tag: "БЕСТСЕЛЛЕР",
    description: "Комфортный велосипед для ежедневных поездок.",
    bg: "#edf1e8",
    color: "#c7f36b"
  },
  {
    id: 2,
    name: "Trail Explorer",
    type: "mountain",
    category: "Горный",
    price: 36400,
    tag: "ДЛЯ ПРИКЛЮЧЕНИЙ",
    description: "Уверенно чувствует себя на лесных тропах.",
    bg: "#e9eee9",
    color: "#92b4a2"
  },
  {
    id: 3,
    name: "Road Sprint",
    type: "road",
    category: "Шоссейный",
    price: 45900,
    tag: "ЛЁГКИЙ",
    description: "Лёгкая модель для длинных и быстрых маршрутов.",
    bg: "#f1ece3",
    color: "#e5a56c"
  },
  {
    id: 4,
    name: "City Breeze",
    type: "city",
    category: "Городской",
    price: 31900,
    tag: "НОВИНКА",
    description: "Стильный спутник для города и парковых дорожек.",
    bg: "#f0e9ed",
    color: "#d9a8c5"
  },
  {
    id: 5,
    name: "Mountain Peak",
    type: "mountain",
    category: "Горный",
    price: 39800,
    tag: "ПРОЧНАЯ РАМА",
    description: "Надёжный выбор для активного отдыха.",
    bg: "#e8edf2",
    color: "#9cb9d6"
  },
  {
    id: 6,
    name: "Road Horizon",
    type: "road",
    category: "Шоссейный",
    price: 52900,
    tag: "ДЛЯ ДАЛЬНИХ ПОЕЗДОК",
    description: "Создан для тех, кто любит открытые дороги.",
    bg: "#f1eee2",
    color: "#d6c36b"
  }
];

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const toast = document.querySelector("#toast");

let activeFilter = "all";
let toastTimer;


let favorites = JSON.parse(
  localStorage.getItem("velocity-favorites") || "[]"
);

function bikeIllustration(color) {
  return `
    <svg viewBox="0 0 360 210" aria-hidden="true">
      <circle cx="75" cy="145" r="54"
              fill="none" stroke="#233b35" stroke-width="5"/>
      <circle cx="285" cy="145" r="54"
              fill="none" stroke="#233b35" stroke-width="5"/>

      <g fill="none" stroke="${color}" stroke-width="9"
         stroke-linecap="round" stroke-linejoin="round">
        <path d="M75 145 L150 65 L205 145 L75 145 L150 65 L285 145 L205 145"/>
        <path d="M205 145 L240 60 L285 145"/>
      </g>

      <g stroke="#233b35" stroke-width="7"
         stroke-linecap="round" fill="none">
        <path d="M135 58 L165 58 M235 60 L265 60"/>
        <path d="M240 60 L250 42 L273 42"/>
        <path d="M150 65 L137 45 L116 45"/>
      </g>

      <circle cx="205" cy="145" r="9"
              fill="${color}" stroke="#233b35" stroke-width="4"/>
    </svg>
  `;
}

function renderBikes() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredBikes = bikes.filter(bike => {
    const matchesType =
      activeFilter === "all" || bike.type === activeFilter;

    const matchesSearch =
      bike.name.toLowerCase().includes(searchTerm) ||
      bike.category.toLowerCase().includes(searchTerm);

    return matchesType && matchesSearch;
  });

  productGrid.innerHTML = filteredBikes.map(bike => `
    <article class="product-card">
      <div class="product-visual" style="--product-bg:${bike.bg}">
        <span class="product-label">${bike.tag}</span>

        <button class="favorite-btn
          ${favorites.includes(bike.id) ? "favorited" : ""}"
          data-favorite="${bike.id}"
          aria-label="Добавить ${bike.name} в избранное">
          ${favorites.includes(bike.id) ? "♥️" : "♡"}
        </button>

        ${bikeIllustration(bike.color)}
      </div>

      <div class="product-info">
        <span class="product-category">${bike.category}</span>
        <h3>${bike.name}</h3>

        <p class="product-description">
          ${bike.description}
        </p>

        <div class="product-bottom">
          <span class="product-price">
            ${bike.price.toLocaleString("ru-RU")} сом
          </span>

          <button class="details-btn"
                  data-details="${bike.id}"
                  aria-label="Подробнее о ${bike.name}">
            ↗️
          </button>
        </div>
      </div>
    </article>
  `).join("");

  resultCount.textContent =
    

  emptyState.classList.toggle(
    "hidden",
    filteredBikes.length !== 0
  );
}

function getBikeWord(count) {
  if (count === 1) {
    return "модель";
  }

  if (count > 1 && count < 5) {
    return "модели";
  }

  return "моделей";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}


filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderBikes();
  });
});


searchInput.addEventListener("input", renderBikes);


productGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");

  if (favoriteButton) {
    const bikeId = Number(favoriteButton.dataset.favorite);

    favorites = favorites.includes(bikeId)
      ? favorites.filter(id => id !== bikeId)
      : [...favorites, bikeId];

    localStorage.setItem(
      "velocity-favorites",
      JSON.stringify(favorites)
    );

    renderBikes();

    showToast(
      favorites.includes(bikeId)
        ? "Добавлено в избранное ♥️"
        : "Удалено из избранного"
    );
  }

  if (detailsButton) {
    const bike = bikes.find(
      item => item.id === Number(detailsButton.dataset.details)
    );

    if (bike) {
      showToast(
       
      );
    }
  }
});


const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formMessage.textContent =
      "Пожалуйста, заполни все поля корректно.";

    formMessage.className = "form-message error";

    contactForm.reportValidity();
    return;
  }
  const formData = new FormData(contactForm);

  const request = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    interest: formData.get("interest"),
    message: formData.get("message").trim(),
    date: new Date().toISOString()
  };

  const savedRequests = JSON.parse(
    localStorage.getItem("velocity-requests") || "[]"
  );

  savedRequests.push(request);

  localStorage.setItem(
    "velocity-requests",
    JSON.stringify(savedRequests)
  );

  formMessage.textContent =
    "Спасибо! Твоя заявка сохранена.";

  formMessage.className = "form-message success";

  contactForm.reset();

  setTimeout(() => {
    formMessage.textContent = "";
    formMessage.className = "form-message";
  }, 3000);
});