// 1. Получаем Canvas и контекст для рисования
const canvasG = document.getElementById('game');
const ctxG = canvasG.getContext('2d');

// 2. Создаём объект для хранения координат мыши
// Изначально фонарик находится в центре Canvas
const mouse = {
  x: canvasG.width / 2,
  y: canvasG.height / 2,
};

// 3. Создаём объекты изображений
const room = new Image();
const cat = new Image();

// Указываем пути к изображениям
room.src = './img/room.jpg';
cat.src = './img/cat.png';

// 4. Создаём объект с данными о коте
const catData = {
  // Случайная координата X
  // Вычитаем 150, чтобы кот не выходил за правую границу Canvas
  x: Math.random() * (canvasG.width - 150),

  // Случайная координата Y
  // Вычитаем 150, чтобы кот не выходил за нижнюю границу Canvas
  y: Math.random() * (canvasG.height - 150),

  // Размеры изображения кота
  width: 150,
  height: 150,
};

// 5. Счётчик загруженных изображений
let loaded = 0;

// Функция вызывается после загрузки каждого изображения
function checkLoaded() {
  loaded++;

  // Если загружены оба изображения, запускаем игру
  if (loaded === 2) {
    requestAnimationFrame(render);
  }
}

// Назначаем функцию проверки загрузки для каждого изображения
room.onload = checkLoaded;
cat.onload = checkLoaded;

// 6. Отслеживаем движение мыши
canvasG.addEventListener('mousemove', (e) => {
  // Получаем положение Canvas относительно окна браузера
  const rect = canvasG.getBoundingClientRect();

  // Переводим координату мыши из системы координат окна
  // в систему координат Canvas
  // Умножаем на отношение размеров Canvas к его отображаемым размерам
  mouse.x = (e.clientX - rect.left) * (canvasG.width / rect.width);
  mouse.y = (e.clientY - rect.top) * (canvasG.height / rect.height);
});

// 7. Проверяем попадание по коту при клике мышью
canvasG.addEventListener('click', () => {
  // Находим центр изображения кота
  // К координате X прибавляем половину ширины
  const dx = mouse.x - (catData.x + catData.width / 2);

  // К координате Y прибавляем половину высоты
  const dy = mouse.y - (catData.y + catData.height / 2);

  // Вычисляем расстояние между курсором и центром кота
  // Используем теорему Пифагора:
  // расстояние = корень из (dx в квадрате + dy в квадрате)
  const distance = Math.sqrt(dx * dx + dy * dy);

  // Если расстояние меньше 60 пикселей,
  // считаем, что игрок нашёл кота
  if (distance < 60) {
    // Показываем сообщение об успешном попадании
    alert('Ты нашел кота 😺');

    // Перемещаем кота в новое случайное место
    // Учитываем его ширину и высоту, чтобы он оставался внутри Canvas
    catData.x = Math.random() * (canvasG.width - catData.width);
    catData.y = Math.random() * (canvasG.height - catData.height);
  }
});

// 8. Функция отрисовки игрового кадра
function render() {
  // Очищаем Canvas перед рисованием нового кадра
  ctxG.clearRect(0, 0, canvasG.width, canvasG.height);

  // 9. Рисуем фоновое изображение комнаты
  // Растягиваем его на всю площадь Canvas
  ctxG.drawImage(room, 0, 0, canvasG.width, canvasG.height);

  // 10. Рисуем кота поверх фонового изображения
  // Используем его текущие координаты и заданные размеры
  ctxG.drawImage(cat, catData.x, catData.y, catData.width, catData.height);

  // 11. Создаём радиальный градиент для эффекта фонарика
  // Первые координаты mouse.x и mouse.y задают центр градиента
  // 40 — радиус внутреннего круга
  // 100 — внешний радиус градиента
  const gradient = ctxG.createRadialGradient(mouse.x, mouse.y, 40, mouse.x, mouse.y, 100);

  // В центре фонарика изображение полностью прозрачно
  gradient.addColorStop(0, 'rgba(0,0,0,0)');

  // На внешней границе создаётся почти чёрная область
  gradient.addColorStop(1, 'rgba(0,0,0,0.95)');

  // Устанавливаем созданный градиент в качестве заливки
  ctxG.fillStyle = gradient;

  // Закрашиваем весь Canvas градиентом
  // Прозрачный центр позволяет видеть комнату и кота
  ctxG.fillRect(0, 0, canvasG.width, canvasG.height);

  // 12. Планируем следующий кадр анимации
  // Функция render будет вызвана снова перед следующей перерисовкой браузера
  requestAnimationFrame(render);
}
