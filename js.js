// Простые анимации при прокрутке
document.addEventListener('DOMContentLoaded', function() {
    
    // Анимация появления элементов
    const animatedElements = document.querySelectorAll('.memory-card, .quote, .gallery-item');
    
    function checkScroll() {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Начальные стили для анимации
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Проверяем при загрузке и прокрутке
    checkScroll();
    window.addEventListener('scroll', checkScroll);

    // Смена цитат
    const quotes = document.querySelectorAll('.quote');
    let currentQuote = 0;

    function showNextQuote() {
        // Скрываем все цитаты
        quotes.forEach(quote => {
            quote.style.display = 'none';
        });
        
        // Показываем текущую цитату
        quotes[currentQuote].style.display = 'block';
        currentQuote = (currentQuote + 1) % quotes.length;
    }

    // Показываем цитаты по очереди
    setInterval(showNextQuote, 5000);
    showNextQuote(); // Показать первую цитату

    console.log('Сайт загружен! 💛 С Днём Рождения!');
});