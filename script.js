// Плавная прокрутка для всех ссылок в навигации
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Отменяем стандартный резкий прыжок

        const targetId = this.getAttribute('href'); // Берем ID раздела
        const targetElement = document.querySelector(targetId); // Находим его

        if (targetElement) {
            // Плавно скроллим к элементу
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});