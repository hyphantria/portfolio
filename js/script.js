document.addEventListener("DOMContentLoaded", () => {
  // Данные для переключателей в карточках услуг
  const TIER_MODES = {
    portrait: {
      standard: {
        label: "Базовый — Портрет (Стандарт)",
        subtitle: "Крупный план, один персонаж",
        price: "3 000 ₽",
        note: "Фиксированная цена",
        features: [
          "Арт по плечи / по пояс",
          "Простой или однотонный фон",
          "Срок: от 4 дней",
          "Правки бесплатно: до 2 раз"
        ]
      },
      chibi: {
        label: "Базовый — Портрет (Чиби)",
        subtitle: "Милый стилизованный крупный план",
        price: "2 200 ₽",
        note: "Фиксированная цена",
        features: [
          "Чиби-портрет по плечи / по пояс",
          "Простой фон с декоративными элементами",
          "Срок: от 3 дней",
          "Правки бесплатно: до 2 раз"
        ]
      }
    },
    character: {
      standard: {
        label: "Расширенный — Персонаж (Стандарт)",
        subtitle: "Полный рост, детализация",
        price: "6 000 ₽",
        note: "Фиксированная цена",
        features: [
          "Арт в полный рост",
          "Детализация одежды и снаряжения",
          "Простой фон",
          "Срок: от 7 дней · правки до 2 раз"
        ]
      },
      chibi: {
        label: "Расширенный — Персонаж (Чиби)",
        subtitle: "Полный рост в чиби-пропорциях",
        price: "4 200 ₽",
        note: "Фиксированная цена",
        features: [
          "Чиби в полный рост",
          "Аккуратная стилизованная детализация",
          "Простой фон",
          "Срок: от 5 дней · правки до 2 раз"
        ]
      }
    },
    illustration: {
      standard: {
        label: "Проектный — Иллюстрация (Стандарт)",
        subtitle: "Персонаж + фон",
        price: "от 9 000 ₽",
        note: "Рассчитывается индивидуально",
        features: [
          "Проработанный сюжетный фон",
          "До 2-х персонажей в кадре",
          "Композиция под сюжет и атмосферу",
          "Срок и правки обсуждаются"
        ]
      },
      chibi: {
        label: "Проектный — Иллюстрация (Чиби)",
        subtitle: "Сюжетная мини-сцена с фоном",
        price: "от 6 500 ₽",
        note: "Рассчитывается индивидуально",
        features: [
          "Проработанный камерный фон",
          "До 2-х чиби-персонажей",
          "Композиция под сюжет",
          "Срок и правки обсуждаются"
        ]
      }
    },
    vtube: {
      vtube2d: {
        label: "Модель — V-tube (Live2D)",
        subtitle: "Скульпт / моделинг",
        price: "от 100 000 ₽",
        note: "Рассчитывается индивидуально",
        features: [
          "PSD с чистой нарезкой по слоям",
          "Проработка эмоций и жестов",
          "Подготовка под Live2D-риггинг",
          "Срок и правки обсуждаются"
        ]
      },
      model3d: {
        label: "Модель — 3D-персонаж",
        subtitle: "3D-скульптинг и моделирование",
        price: "от 100 000 ₽",
        note: "Рассчитывается индивидуально",
        features: [
          "3D-модель в Blender / Cinema 4D",
          "Настройка материалов и базовых эмоций",
          "Подготовка под риг / рендер",
          "Срок и правки обсуждаются"
        ]
      }
    }
  };

  // 1. Переключение режимов (Стандарт / Чиби, V-tube / 3D)
  document.querySelectorAll(".price-card").forEach((card) => {
    const tierKey = card.dataset.tier;
    const buttons = card.querySelectorAll(".mode-btn");
    const selectBtn = card.querySelector(".select-service-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const modeKey = btn.dataset.mode;
        const data = TIER_MODES[tierKey]?.[modeKey];
        if (!data) return;

        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        card.querySelector('[data-field="subtitle"]').textContent = data.subtitle;
        card.querySelector('[data-field="price"]').textContent = data.price;
        card.querySelector('[data-field="note"]').textContent = data.note;

        const listEl = card.querySelector('[data-field="features"]');
        listEl.innerHTML = data.features.map((item) => `<li>${item}</li>`).join("");

        selectBtn.dataset.serviceName = data.label;
      });
    });
  });

  // 2. Подстановка выбранной услуги и модулей в форму заказа
  const orderDetails = document.getElementById("orderDetails");
  const contactSection = document.getElementById("contact");

  document.querySelectorAll(".select-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.serviceName;
      const current = orderDetails.value.trim();
      const line = `Выбранный тариф: ${chosen}`;
      orderDetails.value = current ? `${line}\n${current}` : `${line}\nОписание идеи: `;
      contactSection.scrollIntoView({ behavior: "smooth" });
      orderDetails.focus();
    });
  });

  document.querySelectorAll(".add-module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mod = btn.dataset.module;
      const tag = `+ Доп. модуль: ${mod}`;
      if (!orderDetails.value.includes(tag)) {
        orderDetails.value = orderDetails.value.trim()
          ? `${orderDetails.value.trim()}\n${tag}`
          : `${tag}\n`;
      }
      contactSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 3. Примерка фото профиля
  const avatarInput = document.getElementById("avatarInput");
  const avatarPreview = document.getElementById("avatarPreview");
  const avatarPlaceholder = document.getElementById("avatarPlaceholder");

  avatarInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    avatarPreview.src = URL.createObjectURL(file);
    avatarPreview.hidden = false;
    avatarPlaceholder.hidden = true;
  });

  // 4. Фильтрация и загрузка работ в портфолио + лайтбокс
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workSlots = document.querySelectorAll(".work-slot");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      workSlots.forEach((slot) => {
        const match = filter === "all" || slot.dataset.category === filter;
        slot.classList.toggle("is-hidden", !match);
      });
    });
  });

  workSlots.forEach((slot) => {
    const frame = slot.querySelector(".work-frame");
    const input = slot.querySelector('input[type="file"]');
    const img = slot.querySelector("img");
    const empty = slot.querySelector(".work-empty");
    const zoomBtn = slot.querySelector(".work-zoom-btn");
    const titleText = slot.querySelector(".work-meta span").textContent;

    frame.addEventListener("click", () => input.click());

    input.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      img.src = URL.createObjectURL(file);
      img.hidden = false;
      empty.hidden = true;
      zoomBtn.hidden = false;
    });

    zoomBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!img.src) return;
      lightboxImg.src = img.src;
      lightboxCaption.textContent = titleText;
      lightbox.showModal();
    });
  });

  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  // 5. Копирование контактов
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const old = btn.textContent;
        btn.textContent = "Скопировано!";
        setTimeout(() => (btn.textContent = old), 1600);
      } catch {
        btn.textContent = text;
      }
    });
  });

  // 6. Обработка формы «Быстрая связь»
  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");

  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const contact = document.getElementById("clientContact").value.trim();
    const details = orderDetails.value.trim();

    formStatus.textContent = `Спасибо, ${name}! Заявка сформирована. Для мгновенной связи на статичном сайте также можно написать в Telegram @doku_ringo.`;
    // Если захочешь подключить реальную отправку на почту без бэкенда, сюда можно добавить fetch() на Formspree
    console.info("Новая заявка:", { name, contact, details });
  });
});