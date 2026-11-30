const form = document.getElementById('form');
const progress = document.getElementById('progress');

form.addEventListener('submit', event => {
    event.preventDefault(); // чтобы страница не перезагружалась

    const formData = new FormData(form); // собираем данные формы

    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'http://localhost:3333/upload');

    // следим за загрузкой файла на сервер
    xhr.upload.addEventListener('progress', function (event) {
        progress.value = event.loaded / event.total;
    });

    // когда всё отправилось
    xhr.addEventListener('readystatechange', function () {
        if (xhr.readyState === xhr.DONE) {
            if (xhr.status === 200) {
                console.log('Файл загружен');
                progress.value = 1;
            } else {
                console.log('Ошибка: ' + xhr.status);
            }
        }
    });

    xhr.send(formData);
});