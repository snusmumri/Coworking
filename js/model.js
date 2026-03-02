// Модальное окно

// Нахождим элементы для модального окна
// все кнопки которые могут открывать модальные окна по дата-атрибуту data-action="model"

const openModelBtns = document.querySelectorAll('[data-action="model"]');

const model = document.querySelector('.model'); // Нашли модальное окно

const closeModelBtn = document.querySelector('#closeModel'); //Нашли кнопку закрытия модальногог окна

const modelBody = document.querySelector('.model__body'); //находим блок с контентом модального окна


// Функция открытия модалки
function openModel() {
     // Обращвемся к модалке и отображаем ее добавляя к ней класс model--open
    model.classList.add('model--open');

    // Добавляем к body класс no-scroll чтобы запретить скролл на странице
    document.body.classList.add('no-scroll');
}

// Функция закрытия модалки
function closeModel() {
    // Закрываем модальное окно удаляя класс model--open
    model.classList.remove('model--open');

    // Возвращаем скролл на странице
    document.body.classList.remove('no-scroll');
}

// Перебераем все кнопки открытия модального окна
openModelBtns.forEach(function(item){

    // Вешаем на них прослушку по клику
    item.addEventListener('click', function () {
        openModel();

    // // Обращвемся к модалке и отображаем ее добавляя к ней класс model--open
    // model.classList.add('model--open');

    // // Добавляем к body класс no-scroll чтобы запретить скролл на странице
    // document.body.classList.add('no-scroll');
    });
});

// Слушаем клик по кнопке  закрытия модального окна
closeModelBtn.addEventListener('click', function() {
    closeModel();

    // // Закрываем модальное окно удаляя класс model--open
    // model.classList.remove('model--open');

    // // Возвращаем скролл на странице
    // document.body.classList.remove('no-scroll');
})


/* Закрытие модалки по оверлею */
model.addEventListener('click', function() {
    closeModel();

    // // Закрываем модальное окно удаляя класс model--open
    // model.classList.remove('model--open');

    // // Возвращаем скролл на странице
    // document.body.classList.remove('no-scroll');
})

// Слушаем клик непосредственно внутри модального окна
modelBody.addEventListener('click', function(event) {
    // Запрещаем закрытие модального окна при клике внутри него
    event.stopPropagation();
})

/* Закрываем модалку нажатием клавиши Escape */
document.addEventListener('keydown', function(event) {
    if (event.code == 'Escape') {
        closeModel();

        // // Закрываем модальное окно удаляя класс model--open
        // model.classList.remove('model--open');

        // // Возвращаем скролл на странице
        // document.body.classList.remove('no-scroll');
    }
})
