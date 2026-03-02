// Акордион
// Находим все блоки topic
const topics = document.querySelectorAll('.topic');

// Обходим все блоки аккордиона
topics.forEach(function(topic) {
    // На какждый блок вешаем прослушку по клику
    topic.addEventListener('click', function(event) {

        // Проверяем был клик внутри копки или нет
        if (event.target.closest('.topic__btn')) {

            // Добавляем или убираем у блока класс topic--open
            // если добавили вернется true если убрали folse
            const toggleResult = topic.classList.toggle('topic--open');

            // Находим контент
            const content = topic.querySelector('.topic__content');

            // Находим картинку
            const img = topic.querySelector('.topic__icon');

            // Если toggleResult вернуло true то меняем картику на минус 
            // Иначе на плюс
            if (toggleResult) {
                img.src = "./img/icons/btn-minus.svg";

                // Меняем высоту отображения контента
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                img.src = "./img/icons/btn-plus.svg";

                content.style.maxHeight = '0px';
            }
        } 
    });
});