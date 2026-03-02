// Находим кнопку открытия мобильной навигации (ищем по id)
const mobileNavBtnOpen = document.querySelector('#openMobileNav');

// Находим кнопку закрытия мобильной навигации
const mobileNavBtnClose = document.querySelector('#closeMobileNav');

// Находим блок мобильной навигации (ищем по классу)
const mobileNav = document.querySelector('.mobile-nav');

// Вешаем прослушку по клику на кнопку открытия мобильной навигации
mobileNavBtnOpen.addEventListener('click', function(){
    // console.log('hhgggfff');

    // По клику добавляем класс mobile-nav--open к блоку мобильной навигации
    mobileNav.classList.add('mobile-nav--open');

    // Скрываем кнопку скрола вверх
    document.body.classList.add('no-scroll');
})

// Вешаем прослушку по клику на кнопку закрытия мобильной навигации
mobileNavBtnClose.addEventListener('click', function(){
    // По клику удаляем класс mobile-nav--open к блоку мобильной навигации
    mobileNav.classList.remove('mobile-nav--open');

    // Включаем скролл
    document.body.classList.remove('no-scroll');
})

// Закрыть мобильную навигацию по клику по ссылкам внутри мобильной навигации

// Находим ссылки внутри блока с мобильной навигацией
const mobileNavLinks = mobileNav.querySelectorAll('a, button');

// console.log(mobileNavLinks);

// Перебераем все ссылки в мобильной навигации
mobileNavLinks.forEach(function(item){
    // console.log(item);

    // Вешаем прослушку на каждую ссылку мобильной навигации
    item.addEventListener('click', function(){
        console.log('click on element');

    // По клику удаляем класс mobile-nav--open к блоку мобильной навигации
    mobileNav.classList.remove('mobile-nav--open');

    // Включаем скролл
    document.body.classList.remove('no-scroll');
    })
})
