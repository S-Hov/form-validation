🇬🇧 README (EN)

# Form Validation with Vanilla JavaScript

A small educational project that implements client-side form validation without any third-party libraries.
The main goal of this project is to explore native browser APIs and build clear, extensible validation logic.

The project is structured as a small reusable component that can be extended further.

## Features

- Required field validation
- Email, length and pattern validation
- Usage of HTML5 Constraint Validation API
- Cross-field password match validation
- Custom error messages
- Validation on `blur`, `change` and `submit`
- Focus on the first invalid field on submit
- Accessibility support (ARIA attributes)

## Technologies Used

- Vanilla JavaScript (ES6+)
- HTML5
- CSS3
- Constraint Validation API
- ARIA

## Project Structure

form-validation/
|-- index.html
|-- style.css
|-- script.js
|-- README.md

## How Validation Works

All validation logic is encapsulated in the `FormValidation` class.

- Required fields are validated using `element.validity`
- Error messages are generated based on the validation error type
- Password matching is implemented via `setCustomValidity`
- The confirmation password field is automatically revalidated when the main password changes

## Why No Libraries

This project intentionally avoids external libraries and frameworks in order to:
- better understand native browser validation
- practice structuring validation logic in JavaScript
- handle real UX cases (focus management, error messages, accessibility)

## Running the Project

Just open `index.html` in your browser.

--------------------------------------------------------------------------------------------

🇷🇺 README (RU)

# Валидация формы на чистом JavaScript

Небольшой учебный проект с реализацией клиентской валидации формы без использования сторонних библиотек.
Основная цель — разобраться в нативных возможностях браузера и написать расширяемую и понятную логику валидации.

Проект сделан как мини-компонент, который можно дорабатывать и переиспользовать.

## Возможности

- Проверка обязательных полей (`required`)
- Валидация email, длины и формата ввода
- Использование HTML5 Constraint Validation API
- Кросс-полевая проверка совпадения паролей
- Кастомные сообщения об ошибках
- Валидация при `blur`, `change` и `submit`
- Фокус на первом невалидном поле при отправке формы
- Поддержка доступности (ARIA атрибуты)

## Используемые технологии

- Vanilla JavaScript (ES6+)
- HTML5
- CSS3
- Constraint Validation API
- ARIA

## Структура проекта

form-validation/
|-- index.html
|-- style.css
|-- script.js
|-- README.md

## Как работает валидация

Вся логика вынесена в класс `FormValidation`.

- Каждое обязательное поле проверяется через `element.validity`
- Сообщения об ошибках формируются на основе типа ошибки
- Для проверки совпадения паролей используется `setCustomValidity`
- Повторный пароль автоматически перевалидируется при изменении основного

## Почему без библиотек

Проект намеренно сделан без сторонних библиотек и фреймворков, чтобы лучше понять:
- как работает нативная валидация браузера
- как организовывать логику валидации в JavaScript
- как обрабатывать реальные UX-сценарии (фокус, сообщения об ошибках, доступность)

## Запуск

Достаточно открыть `index.html` в браузере.
