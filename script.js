"use strict";

// Запускаем код, когда HTML полностью загружен
document.addEventListener("DOMContentLoaded", () => {

  // ===== ДАННЫЕ ДЛЯ ТАРИФОВ =====
  // Объект со всеми вариантами: карточка → режим → текст/цена/фичи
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

  // ===== БУРГЕР-МЕНЮ =====
  // Клик по бургеру открывает/закрывает навигацию; клик по ссылке закрывает
  function initBurger() {
    const burger = document.getElementById("burgerBtn");
    const nav = document.getElementById("mainNav");
    if (!burger || !nav) return;

    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ===== ПЕРЕКЛЮЧАТЕЛИ ТАРИФОВ =====
  // При клике на Стандарт/Чиби берём данные из TIER_MODES и подменяем текст в карточке
  function initPricing() {
    document.querySelectorAll(".price-card").forEach((card) => {
      const tierKey = card.dataset.tier;
      const buttons = card.querySelectorAll(".mode-btn");
      const selectBtn = card.querySelector(".select-service-btn");

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const modeKey = btn.dataset.mode;
          const data = TIER_MODES[tierKey]?.[modeKey];
          if (!data) return;

          // Подсветка активной кнопки
          buttons.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");

          // Меняем заголовок (например, V-tube ↔ 3D-модель)
          const titleEl = card.querySelector('[data-field="title"]');
          if (titleEl && data.title) titleEl.textContent = data.title;

          // Подставляем остальные поля
          card.querySelector('[data-field="subtitle"]').textContent = data.subtitle;
          card.querySelector('[data-field="price"]').textContent = data.price;
          card.querySelector('[data-field="note"]').textContent = data.note;

          // Пересобираем список фич
          const listEl = card.querySelector('[data-field="features"]');
          listEl.innerHTML = data.features.map((item) => `<li>${item}</li>`).join("");

          // Запоминаем название тарифа для кнопки «Выбрать»
          if (selectBtn) selectBtn.dataset.serviceName = data.label;
        });
      });
    });
  }

  // ===== ФОРМА ЗАКАЗА =====
  // Кнопка «Выбрать» добавляет строку с тарифом в textarea и скроллит к форме
  function initOrderForm() {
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

    // Кнопка «Добавить» у модулей добавляет строку, если её ещё нет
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
  }

  // ===== ПОРТФОЛИО: ФИЛЬТРЫ + КАРУСЕЛЬ + ЛАЙТБОКС =====
  function initPortfolio() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const workSlots = Array.from(document.querySelectorAll(".work-slot"));
    const gallery = document.getElementById("gallery");
    const prevBtn = document.querySelector(".carousel-prev");
    const nextBtn = document.querySelector(".carousel-next");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxClose = document.getElementById("lightboxClose");

    const PER_PAGE = 3;   // сколько карточек видно в окне
    let currentIndex = 0; // индекс первой видимой карточки

    // Карточки, которые не скрыты фильтром
    function getVisibleSlots() {
      return workSlots.filter((slot) => !slot.classList.contains("is-hidden"));
    }

    // Пересчёт сдвига карусели; animate=false — без анимации
    function renderPage(animate = true) {
      if (!gallery) return;

      const visible = getVisibleSlots();
      const maxIndex = Math.max(0, visible.length - PER_PAGE);

      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      // Шаг = ширина карточки + gap
      const firstSlot = visible[0] || workSlots[0];
      let step = 0;

      if (firstSlot) {
        const style = getComputedStyle(gallery);
        const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
        step = firstSlot.getBoundingClientRect().width + gap;
      }

      const offset = currentIndex * step;

      // Сдвиг через GSAP, если он подключён; иначе через transform
      if (window.gsap) {
        gsap.to(gallery, {
          x: -offset,
          duration: animate ? 0.45 : 0,
          ease: "power2.out"
        });
      } else {
        gallery.style.transition = animate ? "transform 0.45s cubic-bezier(0.25,0.8,0.25,1)" : "none";
        gallery.style.transform = `translateX(-${offset}px)`;
      }

      // Неактивные стрелки на краях
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
    }

    // Применение фильтра: скрываем несовпадающие категории
    function applyFilter(filter) {
      workSlots.forEach((slot) => {
        const match = filter === "all" || slot.dataset.category === filter;
        slot.classList.toggle("is-hidden", !match);
      });

      currentIndex = 0;
      if (gallery) {
        gallery.style.transition = "none";
        gallery.style.transform = "translateX(0)";
        if (window.gsap) gsap.set(gallery, { x: 0 });
      }
      requestAnimationFrame(() => renderPage(false));

      // Запоминаем выбранный фильтр (localStorage, если доступен)
      try {
        localStorage.setItem("portfolioFilter", filter);
      } catch (_) {
        // localStorage может быть недоступен
      }
    }

    // Делегирование: один обработчик на контейнер фильтров
    const filtersWrap = document.querySelector(".portfolio-filters");
    if (filtersWrap) {
      filtersWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterButtons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        applyFilter(btn.dataset.filter);
      });
    }

    // Восстановление фильтра при загрузке
    try {
      const saved = localStorage.getItem("portfolioFilter");
      if (saved) {
        const btn = document.querySelector(`.filter-btn[data-filter="${saved}"]`);
        if (btn) {
          filterButtons.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          applyFilter(saved);
        } else {
          renderPage(false);
        }
      } else {
        renderPage(false);
      }
    } catch (_) {
      renderPage(false);
    }

    // Стрелки карусели: шаг на одну карточку
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentIndex -= 1;
        renderPage(true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentIndex += 1;
        renderPage(true);
      });
    }

    // Пересчёт при изменении размера окна
    window.addEventListener("resize", () => renderPage(false));

    // Делегирование клика по картинкам → открываем лайтбокс
    if (gallery && lightbox) {
      gallery.addEventListener("click", (e) => {
        const frame = e.target.closest(".work-frame");
        if (!frame) return;
        const img = frame.querySelector("img");
        if (!img || !img.src) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || "";
        lightbox.showModal();
      });
    }

    // Закрытие лайтбокса
    if (lightboxClose && lightbox) {
      lightboxClose.addEventListener("click", () => lightbox.close());
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.close();
      });
    }

    // GSAP-появление карточек при загрузке
    if (window.gsap) {
      gsap.from(".work-slot", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out"
      });
    }
  }

  // ===== КОПИРОВАНИЕ КОНТАКТОВ =====
  // Клик по тексту контакта копирует его в буфер и меняет подпись на «Скопировано!»
  function initCopy() {
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          const old = btn.textContent;
          btn.textContent = "Скопировано!";
          setTimeout(() => (btn.textContent = old), 1600);
        } catch (_) {
          btn.textContent = text;
        }
      });
    });
  }

  // ===== ФОРМА СВЯЗИ =====
  // Проверяем обязательные поля и выводим сообщение в formStatus
  function initContactForm() {
    const orderForm = document.getElementById("orderForm");
    const formStatus = document.getElementById("formStatus");
    const orderDetails = document.getElementById("orderDetails");

    if (!orderForm) return;

    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const contact = document.getElementById("clientContact").value.trim();
      const details = orderDetails ? orderDetails.value.trim() : "";

      if (!name || !contact) {
        if (formStatus) formStatus.textContent = "Пожалуйста, заполните имя и контакт.";
        return;
      }

      if (formStatus) {
        formStatus.textContent = `Спасибо, ${name}! Заявка сформирована. Для мгновенной связи также можно написать в Telegram @doku_ringo.`;
      }
      console.info("Новая заявка:", { name, contact, details });
    });
  }

  // ===== ЗАПУСК =====
  initBurger();
  initPricing();
  initOrderForm();
  initPortfolio();
  initCopy();
  initContactForm();
});