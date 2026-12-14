# Иконки приложений

| Дышу | ЕмМолоко | ЕмЯйцо | ЕмПрикорм | НеКрапива |
| :---: | :---: | :---: | :---: | :---: |
| <img width="72" alt="Лёгкие" src="https://maksimkorsunov259-lab.github.io/dyshu-diary/assets/family-192.png"> | <img width="72" alt="Капля молока" src="https://maksimkorsunov259-lab.github.io/em-moloko/assets/family-192.png"> | <img width="72" alt="Яйцо" src="https://maksimkorsunov259-lab.github.io/em-yaytso/assets/family-192.png"> | <img width="72" alt="Чашка с ложкой" src="https://maksimkorsunov259-lab.github.io/em-prikorm/assets/family-192.png"> | <img width="72" alt="Элементы крапивницы" src="https://maksimkorsunov259-lab.github.io/ne-krapiva/assets/family-192.png"> |

Общий шаблон [build_family_icons.cjs](../tools/build_family_icons.cjs) задаёт квадрат 512 × 512, скругление в 2/7 стороны, дугу, три ступени и плюс. Для нового приложения добавьте в `themes` цвета и функцию, которая рисует центральный символ. Координаты общих элементов заданы один раз в `frame()`.

## Где используется каждый файл

| Файл в папке assets | Назначение |
| --- | --- |
| family-192.png | Вкладка браузера и значок приложения 192 × 192 |
| family-512.png | Шапка и значок приложения 512 × 512 |
| family-180.png | Домашний экран iOS. Система сама скругляет углы |
| family-maskable-512.png | Адаптивная иконка Android с запасом по краям для системной маски |

В шапке используйте класс `family-brand-logo`. Сторона квадрата равна 56 пикселям, на экранах шириной до 380 пикселей включительно она равна 49 пикселям.

## Сборка

Для сборки нужны Node.js, модуль Playwright и Chromium. Если Chromium установлен вне `/usr/bin/chromium`, задайте переменную `CHROMIUM_PATH`.

Из корня репозитория «ЕмПрикорм» выполните `node tools/build_family_icons.cjs em-prikorm`, затем `python tools/build_sw.py` и `node --test tests/family-icons.test.cjs`.

Команда `node tools/build_family_icons.cjs` без аргументов обновляет картинки во всех пяти репозиториях, если их папки лежат рядом. После обновления пересоберите офлайн-кеш каждого приложения. При добавлении приложения подключите файлы в HTML, веб-манифесте и списке ресурсов для работы без интернета.
