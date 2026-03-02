// console.log('ffff');

// Находим кнопку по id scrolToTopBtn
const scrollButton = document.querySelector('#scrolToTopBtn');

// console.dir(scrollButton);
// console.log(scrollButton);

// Слушаем событие скрола на странице
window.addEventListener('scroll', function(){
    console.log('scroll');
    // Если пользователь проскролил страницу по высоте больше чем высота экрана
    if (window.pageYOffset > window.innerHeight) {
        // Тогда к кнопке добавляем класс top-link--visible чтобы отобразить ее
        scrollButton.classList.add('top-link--visible');
    } else {
        // Скрываем кнопку когда проскролились на самый верх
        scrollButton.classList.remove('top-link--visible');
    }
})