// Мобильное меню
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('nav');

mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    mobileMenuBtn.innerHTML = nav.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Модальное окно для записи
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const signupButtons = document.querySelectorAll('.signup-btn');

// Открытие модального окна при клике на кнопки "Записаться"
signupButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Блокируем прокрутку фона
    });
});

// Закрытие модального окна
modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Возвращаем прокрутку
});

// Закрытие модального окна при клике на фон
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Закрытие модального окна при нажатии Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Аккордеон для раздела "Сведения об образовательной организации"
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    
    header.addEventListener('click', () => {
        // Закрываем все открытые элементы
        accordionItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Переключаем текущий элемент
        item.classList.toggle('active');
    });
});

// Анимации при при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.advantage-card, .fleet-item, .category-card, .instructor-card, .accordion-item').forEach(el => {
    observer.observe(el);
});

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Закрываем мобильное меню после клика
            nav.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Закрываем мобильную панель доступности
            mobileAccessibilityPanel.classList.remove('active');
        }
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

document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // Для десктопов - работа при наведении
    dropdowns.forEach(dropdown => {
        // Открытие при наведении (только для десктопов)
        dropdown.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                this.classList.add('active');
            }
        });
        
        // Закрытие при уходе курсора (только для десктопов)
        dropdown.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                this.classList.remove('active');
            }
        });
        
        // Для мобильных - работа по клику
        const toggle = dropdown.querySelector('.dropdown-toggle');
        if (toggle) {
            toggle.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdowns.forEach(other => {
                        if (other !== dropdown) {
                            other.classList.remove('active');
                        }
                    });
                    dropdown.classList.toggle('active');
                }
            });
        }
    });
    
    // Закрытие выпадающих меню при клике вне их области
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown') && window.innerWidth <= 768) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
    
    // Обработка изменения размера окна
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
});

// Слайдер для учебных маршрутов
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    // Создаем точки для навигации
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    function goToSlide(slideIndex) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = slideIndex;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        goToSlide(nextIndex);
    }

    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        goToSlide(prevIndex);
    }

    // Обработчики событий
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Автопрокрутка
    let slideInterval = setInterval(nextSlide, 5000);

    // Останавливаем автопрокрутку при наведении
    const slider = document.querySelector('.slider-container');
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
}

// Аккордеон для вопросов-ответов
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Закрываем все остальные элементы
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Переключаем текущий элемент
            item.classList.toggle('active');
        });
    });
}

// Панель доступности (десктоп)
const accessibilityToggle = document.getElementById('accessibility-toggle');
const accessibilityPanel = document.querySelector('.accessibility-panel');
const resetAccessibility = document.getElementById('reset-accessibility');

if (accessibilityToggle) {
    accessibilityToggle.addEventListener('click', () => {
        accessibilityPanel.classList.toggle('active');
    });
}

// Мобильная панель доступности
const mobileAccessibilityToggle = document.getElementById('mobile-accessibility-toggle');
const mobileAccessibilityPanel = document.getElementById('mobile-accessibility-panel');
const mobileResetAccessibility = document.getElementById('mobile-reset-accessibility');

if (mobileAccessibilityToggle) {
    mobileAccessibilityToggle.addEventListener('click', () => {
        mobileAccessibilityPanel.classList.toggle('active');
    });
}

// Функции доступности
function setupAccessibility() {
    const options = [
        { id: 'high-contrast', mobile: 'mobile-high-contrast' },
        { id: 'large-font', mobile: 'mobile-large-font' },
        { id: 'grayscale', mobile: 'mobile-grayscale' },
        { id: 'underline-links', mobile: 'mobile-underline-links' }
    ];

    options.forEach(opt => {
        const desktop = document.getElementById(opt.id);
        const mobile = document.getElementById(opt.mobile);

        if (desktop) {
            desktop.addEventListener('change', function() {
                document.body.classList.toggle(opt.id.replace('-', '-'), this.checked);
                if (mobile) mobile.checked = this.checked;
            });
        }

        if (mobile) {
            mobile.addEventListener('change', function() {
                document.body.classList.toggle(opt.id.replace('-', '-'), this.checked);
                if (desktop) desktop.checked = this.checked;
            });
        }
    });
}

setupAccessibility();

// Сброс настроек
function resetAccessibilitySettings() {
    const classes = ['high-contrast', 'large-font', 'grayscale', 'underline-links'];
    document.body.classList.remove(...classes);

    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        if (cb.id.includes('high-contrast') || 
            cb.id.includes('large-font') || 
            cb.id.includes('grayscale') || 
            cb.id.includes('underline-links')) {
            cb.checked = false;
        }
    });
}

if (resetAccessibility) {
    resetAccessibility.addEventListener('click', resetAccessibilitySettings);
}
if (mobileResetAccessibility) {
    mobileResetAccessibility.addEventListener('click', resetAccessibilitySettings);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initSlider();
    initFAQ();
});
