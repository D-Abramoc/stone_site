// ===== БУРГЕР-МЕНЮ =====
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            nav.classList.toggle('open');
        });

        // Закрываем меню при клике на ссылку
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                nav.classList.remove('open');
            });
        });
    }

    // ===== АНИМАЦИЯ ПРИ СКРОЛЛЕ =====
    const fadeElements = document.querySelectorAll('.service-card, .work-item, .about__text, .about__image, .contact-item, .contacts__form');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // ===== КОНТАКТНАЯ ФОРМА =====
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = form.querySelector('input[name="name"]').value.trim();
            const phone = form.querySelector('input[name="phone"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim() || 'не указан';
            const message = form.querySelector('textarea[name="message"]').value.trim();

            if (!name || !phone || !message) {
                alert('Пожалуйста, заполните все обязательные поля (Имя, Телефон, Сообщение).');
                return;
            }

            // Формируем письмо для mailto
            const subject = encodeURIComponent(`Сообщение от ${name} (Мастерская камня)`);
            const body = encodeURIComponent(
                `Имя: ${name}\n` +
                `Телефон: ${phone}\n` +
                `Email: ${email}\n\n` +
                `Сообщение:\n${message}`
            );

            // Открываем почтовый клиент
            window.location.href = `mailto:tarasova-au@mail.ru?subject=${subject}&body=${body}`;

            // Показываем уведомление
            alert('✉️ Письмо открыто в вашем почтовом клиенте. Отправьте его, и мы свяжемся с вами!');
            
            // Опционально — очистить форму
            // form.reset();
        });
    }

    // ===== ПЛАВНАЯ ПРОКРУТКА =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});