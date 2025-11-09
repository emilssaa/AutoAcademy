// Мобильное меню
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('nav');
mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    mobileMenuBtn.innerHTML = nav.classList.contains('active')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

// Функционал для кнопок информации
document.addEventListener('DOMContentLoaded', function() {
    const infoButtons = document.querySelectorAll('.info-btn');
    const infoSections = document.querySelectorAll('.info-section-content');
    const infoPlaceholder = document.querySelector('.info-placeholder');
    const infoDisplay = document.querySelector('.info-display');
    
    // Функция для плавной прокрутки к элементу
    function scrollToElement(element, offset = 100) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    
    infoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Убираем активный класс со всех кнопок
            infoButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            
            // Добавляем активный класс к текущей кнопке
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');
            
            // Скрываем все секции
            infoSections.forEach(section => {
                section.style.display = 'none';
                section.setAttribute('aria-hidden', 'true');
            });
            
            // Скрываем placeholder
            infoPlaceholder.style.display = 'none';
            infoPlaceholder.setAttribute('aria-hidden', 'true');
            
            // Показываем выбранную секцию
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.style.display = 'block';
                targetSection.setAttribute('aria-hidden', 'false');
                
                // Прокручиваем к секции с небольшим отступом
                setTimeout(() => {
                    scrollToElement(infoDisplay, 120);
                }, 100);
            }
        });
    });
    
    // Закрытие мобильного меню при клике на ссылку
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Изменение шапки при скролле
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            document.querySelector('header').style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            document.querySelector('header').style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
        }
    });
    
    // Обработка нажатия клавиш для доступности
    document.addEventListener('keydown', function(e) {
        // Закрытие модального окна при нажатии Escape
        if (e.key === 'Escape') {
            nav.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Улучшение доступности для кнопок информации
    infoButtons.forEach((button, index) => {
        button.setAttribute('tabindex', '0');
        button.setAttribute('aria-selected', 'false');
        button.setAttribute('role', 'tab');
        
        // Навигация с клавиатуры
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                const nextIndex = (index + 1) % infoButtons.length;
                infoButtons[nextIndex].focus();
            }
            
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                const prevIndex = (index - 1 + infoButtons.length) % infoButtons.length;
                infoButtons[prevIndex].focus();
            }
        });
    });
    
    // Установка атрибутов доступности для секций
    infoSections.forEach(section => {
        section.setAttribute('aria-hidden', 'true');
        section.setAttribute('role', 'tabpanel');
    });
    
    infoPlaceholder.setAttribute('aria-hidden', 'false');
});

// Обработчик изменения размера окна для улучшения мобильного опыта
window.addEventListener('resize', function() {
    // Закрываем мобильное меню при переходе на десктоп
    if (window.innerWidth > 768) {
        nav.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Предотвращение масштабирования на мобильных устройствах при двойном тапе
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Модальное окно для записи
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const signupButtons = document.querySelectorAll('.signup-btn');

// Открытие модального окна
signupButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Закрытие модального окна
modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

// Закрытие при клике на фон
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Закрытие при Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});