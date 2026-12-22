document.addEventListener("DOMContentLoaded", () => {
  const TIER_MODES = {
    portrait: {
      standard: {
        title: "Портрет",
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
        title: "Чиби-портрет",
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
        title: "Персонаж",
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
        title: "Чиби-персонаж",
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
        title: "Иллюстрация",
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
        title: "Чиби-иллюстрация",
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
        title: "V-tube",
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
        title: "3D-модель",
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

  // 1. Переключатели тарифов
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

        const titleEl = card.querySelector('[data-field="title"]');
        if (titleEl && data.title) titleEl.textContent = data.title;

        card.querySelector('[data-field="subtitle"]').textContent = data.subtitle;
        card.querySelector('[data-field="price"]').textContent = data.price;
        card.querySelector('[data-field="note"]').textContent = data.note;

        const listEl = card.querySelector('[data-field="features"]');
        listEl.innerHTML = data.features.map((item) => `<li>${item}</li>`).join("");

        if (selectBtn) selectBtn.dataset.serviceName = data.label;
      });
    });
  });

  // 2. Подстановка услуги/модулей в форму
  const orderDetails = document.getElementById("orderDetails");
  const contactSection = document.getElementById("contact");

  document.querySelectorAll(".select-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!orderDetails || !contactSection) return;
      const chosen = btn.dataset.serviceName || "Услуга";
      const current = orderDetails.value.trim();
      const line = `Выбранный тариф: ${chosen}`;
      orderDetails.value = current ? `${line}\n${current}` : `${line}\nОписание идеи: `;
      contactSection.scrollIntoView({ behavior: "smooth" });
      orderDetails.focus();
    });
  });

  document.querySelectorAll(".add-module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!orderDetails || !contactSection) return;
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

  // 3. Портфолио: фильтры + плавная карусель по 3 + лайтбокс
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workSlots = Array.from(document.querySelectorAll(".work-slot"));
  const gallery = document.getElementById("gallery");
  const prevBtn = document.querySelector(".carousel-prev");
  const nextBtn = document.querySelector(".carousel-next");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const PER_PAGE = 3;
  let currentPage = 0;

  function getVisibleSlots() {
    return workSlots.filter((slot) => !slot.classList.contains("is-hidden"));
  }

  function renderPage(animate = true) {
    if (!gallery) return;

    const visible = getVisibleSlots();
    const pages = Math.max(1, Math.ceil(visible.length / PER_PAGE));

    if (currentPage >= pages) currentPage = pages - 1;
    if (currentPage < 0) currentPage = 0;

    const firstSlot = visible[0] || workSlots[0];
    let step = 0;

    if (firstSlot) {
      const style = getComputedStyle(gallery);
      const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
      step = firstSlot.getBoundingClientRect().width + gap;
    }

    const offset = currentPage * PER_PAGE * step;

    if (animate) {
      gallery.style.transition = "transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1)";
    } else {
      gallery.style.transition = "none";
    }

    gallery.style.transform = `translateX(-${offset}px)`;

    if (prevBtn) prevBtn.disabled = currentPage === 0;
    if (nextBtn) nextBtn.disabled = currentPage >= pages - 1;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      workSlots.forEach((slot) => {
        const match = filter === "all" || slot.dataset.category === filter;
        slot.classList.toggle("is-hidden", !match);
      });

      currentPage = 0;

      if (gallery) {
        gallery.style.transition = "none";
        gallery.style.transform = "translateX(0)";
      }

      requestAnimationFrame(() => renderPage(false));
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentPage -= 1;
      renderPage(true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentPage += 1;
      renderPage(true);
    });
  }

  window.addEventListener("resize", () => renderPage(false));

  // Лайтбокс по клику на картинку
  workSlots.forEach((slot) => {
    const frame = slot.querySelector(".work-frame");
    const img = slot.querySelector("img");

    if (!frame || !img || !lightbox) return;

    frame.addEventListener("click", () => {
      if (!img.src) return;
      lightboxImg.src = img.src;
      lightboxCaption.textContent = "";
      lightbox.showModal();
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  renderPage(false);

  // 4. Копирование контактов (по клику на сам текст)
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

  // 5. Форма
  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const contact = document.getElementById("clientContact").value.trim();
      const details = orderDetails ? orderDetails.value.trim() : "";

      if (formStatus) {
        formStatus.textContent = `Спасибо, ${name}! Заявка сформирована. Для мгновенной связи также можно написать в Telegram @doku_ringo.`;
      }
      console.info("Новая заявка:", { name, contact, details });
    });
  }
});