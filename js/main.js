// Tiny slider

// const { lazy } = require("react");

const slider = tns({
    container: '.slider',
    items: 2.7,
    gutter: 10,
    mouseDrag: true,
    speed: 400,
    // loop: false, ломает работу с lazyload
    // slider: 'page',
    // autoplay: true,
    autoWidth: true,
    lazyload: true,
    swipeAngle: true,
    controlsContainer: '.locations__controls',
    nav: false,
})

// Кнопки управления слайдером на мобилке
const prevMobile = document.querySelector('.locations__controls--mobile .prev');

const nextMobile = document.querySelector('.locations__controls--mobile .next');

// Обращаемся к кнопке по событию клика и вешаем на них метод перелистывания слайдера вперед и назад
// prevMobile.addEventListener('click', function() {
//     slider.goTo('prev');
// })

// nextMobile.addEventListener('click', function() {
//     slider.goTo('next');
// })


prevMobile.onclick = () => slider.goTo('prev');

nextMobile.onclick = () => slider.goTo('next');
