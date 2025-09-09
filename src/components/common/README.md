# Avatar Component

Универсальный компонент для отображения аватаров пользователей с поддержкой Fancybox для просмотра изображений.

## Возможности

- ✅ Отображение изображений, инициалов или заглушки
- ✅ Поддержка различных размеров (sm, md, lg, xl)
- ✅ Автоматическая нормализация URL через `fileUtils.js`
- ✅ **Fancybox для профессионального просмотра изображений**
- ✅ Поддержка групп для галереи
- ✅ Адаптивный дизайн
- ✅ Обработка ошибок загрузки

## Использование

### Базовое использование

```vue
<template>
  <Avatar 
    :src="user.avatarFileName" 
    :username="user.fullName"
    size="md"
    clickable
  />
</template>
```

### С группировкой для галереи

```vue
<template>
  <Avatar 
    :src="user.avatarFileName" 
    :username="user.fullName"
    group="user-gallery"
    clickable
  />
</template>
```

## Props

| Prop | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `src` | `String \| Object` | `null` | URL изображения или объект файла |
| `username` | `String` | `''` | Имя пользователя для генерации инициалов |
| `size` | `String` | `'md'` | Размер аватара: `sm`, `md`, `lg`, `xl` |
| `alt` | `String` | `'Аватар'` | Альтернативный текст |
| `showZoomIcon` | `Boolean` | `true` | Показывать иконку увеличения |
| `clickable` | `Boolean` | `true` | Можно ли кликать на аватар |
| `fallback` | `String` | `''` | Fallback для ошибок загрузки |
| `group` | `String` | `'avatars'` | Группа для Fancybox галереи |

## Events

| Event | Payload | Описание |
|-------|---------|----------|
| `click` | `src \| null` | Клик по аватару |
| `load` | `event` | Успешная загрузка изображения |
| `error` | `event` | Ошибка загрузки изображения |

## Fancybox возможности

### Автоматические функции
- **Масштабирование**: Колесо мыши, кнопки +/-
- **Панорамирование**: Перетаскивание изображения
- **Полноэкранный режим**: Кнопка fullscreen
- **Слайдшоу**: Автоматическое переключение
- **Миниатюры**: Превью изображений
- **Скачивание**: Кнопка загрузки

### Настройки Fancybox
```javascript
const fancyboxOptions = {
  dragToClose: true,        // Закрытие перетаскиванием
  closeButton: true,        // Кнопка закрытия
  fullscreen: true,         // Полноэкранный режим
  keyboard: true,           // Управление клавиатурой
  zoom: true,               // Масштабирование
  panzoom: true,            // Панорамирование
  
  Image: {
    zoom: true,             // Масштабирование изображений
    click: 'close',         // Клик для закрытия
    wheel: 'slide',         // Колесо мыши для слайдов
    zoomFade: true,         // Плавное масштабирование
    zoomRatio: 0.5,         // Шаг масштабирования
  },
  
  Toolbar: {
    display: [
      'prev', 'counter', 'next',  // Навигация
      'zoom', 'slideshow',        // Масштаб и слайдшоу
      'fullscreen', 'download',   // Полноэкранный и скачивание
      'thumbs', 'close',          // Миниатюры и закрытие
    ],
  },
}
```

### Группировка для галереи

```vue
<template>
  <!-- Все аватары в одной галерее -->
  <div v-for="user in users" :key="user.id">
    <Avatar 
      :src="user.avatarFileName" 
      :username="user.fullName"
      group="user-gallery"
      clickable
    />
  </div>
</template>
```

## Размеры

| Размер | Ширина | Высота | Инициалы |
|--------|--------|--------|----------|
| `sm` | 32px | 32px | 0.5em |
| `md` | 48px | 48px | 0.6em |
| `lg` | 64px | 64px | 0.7em |
| `xl` | 96px | 96px | 0.8em |

## Стили

### Основные классы
- `.avatar-container` - Контейнер аватара
- `.avatar-wrapper` - Обертка с размерами
- `.avatar-image-container` - Контейнер изображения
- `.avatar-initials` - Контейнер инициалов
- `.avatar-placeholder` - Заглушка

### Состояния
- `.cursor-pointer` - Курсор-указатель при кликабельности
- `.hover:scale-105` - Эффект при наведении
- `.size-{sm|md|lg|xl}` - Размеры

## Интеграция с fileUtils.js

Компонент автоматически использует `normalizeFileUrl` из `fileUtils.js` для:
- Нормализации URL изображений
- Конвертации старых форматов URL
- Очистки двойных слешей
- Поддержки внешнего хранилища

## Примеры использования

### В таблице пользователей
```vue
<UserTable>
  <template #avatar="{ user }">
    <Avatar 
      :src="user.avatarFileName" 
      :username="user.fullName"
      size="sm"
      clickable
    />
  </template>
</UserTable>
```

### В модальном окне деталей
```vue
<UserDetailModal>
  <template #avatar="{ user }">
    <Avatar 
      :src="user.avatarFileName" 
      :username="user.fullName"
      size="xl"
      group="user-details"
      clickable
    />
  </template>
</UserDetailModal>
```

### В профиле пользователя
```vue
<ProfileView>
  <Avatar 
    :src="profile.avatarFileName" 
    :username="profile.fullName"
    size="lg"
    group="profile-gallery"
    clickable
  />
</ProfileView>
```

## Зависимости

- `@fancyapps/ui` - Библиотека для просмотра изображений
- `@/utils/fileUtils` - Утилиты для работы с файлами

## Браузерная поддержка

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Производительность

- Ленивая загрузка изображений
- Автоматическая очистка ресурсов Fancybox
- Оптимизированные стили CSS
- Минимальный размер бандла
