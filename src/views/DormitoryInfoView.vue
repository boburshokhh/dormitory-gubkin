<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <!-- Заголовок страницы -->
      <div class="bg-white shadow rounded-lg mb-8">
        <div class="px-6 py-8 text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">
            Информация о домах проживания студентов
          </h1>
          <p class="text-xl text-gray-600">
            Комфортное и безопасное проживание для студентов всех курсов
          </p>
        </div>
      </div>

      <!-- Общая информация -->
      <div class="bg-white shadow rounded-lg mb-8">
        <div class="px-6 py-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <svg
              class="w-6 h-6 text-blue-600 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Общая информация
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-blue-50 rounded-lg p-6">
              <h3 class="text-lg font-semibold text-blue-900 mb-3">Количество общежитий</h3>
              <p class="text-blue-800 text-3xl font-bold">2</p>
              <p class="text-blue-700 text-sm">ДПС №1 и ДПС №2</p>
            </div>
            <div class="bg-green-50 rounded-lg p-6">
              <h3 class="text-lg font-semibold text-green-900 mb-3">Размещение по курсам</h3>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-green-800 font-medium">1 курс:</span>
                  <span class="text-green-700">ДПС №1</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-green-800 font-medium">2, 3, 4 и 5 курсы:</span>
                  <span class="text-green-700">ДПС №2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ДПС №1 и ДПС №2 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <!-- ДПС №1 -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg
                class="w-6 h-6 text-indigo-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              ДПС №1
            </h2>

            <div class="space-y-4">
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-semibold text-gray-900 mb-2 flex items-center">
                  <svg
                    class="w-4 h-4 text-gray-600 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                  </svg>
                  Адрес
                </h4>
                <p class="text-gray-700 text-sm">
                  г. Ташкент, Мирзо-Улугбекский район, ул. Дурмон йули, 34
                </p>
                <p class="text-gray-600 text-xs mt-1">Конструкция: Металло-бетонный каркас</p>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="text-center bg-indigo-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-indigo-600">4</div>
                  <div class="text-sm text-indigo-800">этажа</div>
                </div>
                <div class="text-center bg-indigo-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-indigo-600">208</div>
                  <div class="text-sm text-indigo-800">мест</div>
                </div>
                <div class="text-center bg-indigo-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-indigo-600">104</div>
                  <div class="text-sm text-indigo-800">комнат</div>
                  <div class="text-xs text-indigo-600">Двухместные комнаты</div>
                </div>
                <div class="text-center bg-indigo-50 rounded-lg p-3">
                  <div class="text-lg font-bold text-indigo-600">5866</div>
                  <div class="text-sm text-indigo-800">м² общая площадь</div>
                </div>
              </div>

              <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 class="font-semibold text-yellow-800 mb-2">Особенность</h4>
                <p class="text-yellow-700 text-sm">
                  Комнаты для девушек расположены на двух этажах здания и имеют отдельный вход
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- ДПС №2 -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg
                class="w-6 h-6 text-purple-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              ДПС №2
            </h2>

            <div class="space-y-4">
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-semibold text-gray-900 mb-2 flex items-center">
                  <svg
                    class="w-4 h-4 text-gray-600 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                  </svg>
                  Адрес
                </h4>
                <p class="text-gray-700 text-sm">
                  г. Ташкент, Мирзо-Улугбекский район, ул. Олимлар, 64
                </p>
                <p class="text-gray-600 text-xs mt-1">Конструкция: Металло-бетонный каркас</p>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="text-center bg-purple-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-purple-600">7</div>
                  <div class="text-sm text-purple-800">этажей</div>
                </div>
                <div class="text-center bg-purple-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-purple-600">240</div>
                  <div class="text-sm text-purple-800">мест</div>
                </div>
                <div class="text-center bg-purple-50 rounded-lg p-3">
                  <div class="text-2xl font-bold text-purple-600">120</div>
                  <div class="text-sm text-purple-800">комнат</div>
                  <div class="text-xs text-purple-600">Двухместные комнаты</div>
                </div>
                <div class="text-center bg-purple-50 rounded-lg p-3">
                  <div class="text-lg font-bold text-purple-600">12198</div>
                  <div class="text-sm text-purple-800">м² общая площадь</div>
                  <div class="text-xs text-purple-600">Земельный участок: 4564 м²</div>
                </div>
              </div>

              <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 class="font-semibold text-yellow-800 mb-2">Особенность</h4>
                <p class="text-yellow-700 text-sm">Комнаты расположены секциями</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Удобства и оплата -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <!-- Удобства и оборудование -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg
                class="w-6 h-6 text-green-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
                />
              </svg>
              Удобства и оборудование
            </h2>

            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <svg
                  class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="text-gray-700">Санузлы на каждом этаже</span>
              </div>
              <div class="flex items-start space-x-3">
                <svg
                  class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="text-gray-700">Ванные комнаты на каждом этаже</span>
              </div>
              <div class="flex items-start space-x-3">
                <svg
                  class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="text-gray-700">Кухни на каждом этаже</span>
              </div>
              <div class="flex items-start space-x-3">
                <svg
                  class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="text-gray-700">Холодильники на этажах</span>
              </div>
              <div class="flex items-start space-x-3">
                <svg
                  class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span class="text-gray-700">Стиральные машины на этажах</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Оплата за проживание -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-6 py-6">
            <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <svg
                class="w-6 h-6 text-blue-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Оплата за проживание
            </h2>

            <div class="space-y-4">
              <div>
                <h4 class="font-semibold text-gray-900 mb-3">Способы оплаты</h4>
                <div class="flex flex-wrap gap-2 mb-4">
                  <span
                    class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                  >
                    CLICK
                  </span>
                  <span
                    class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                  >
                    Payme
                  </span>
                  <span
                    class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800"
                  >
                    Ipoteka Retail
                  </span>
                </div>

                <!-- Инструкция по оплате через Ipoteka Retail -->
                <div class="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                  <h5 class="font-semibold text-purple-900 mb-3 flex items-center">
                    <svg
                      class="w-5 h-5 text-purple-600 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      ></path>
                    </svg>
                    Оплата через приложение Ipoteka Retail
                  </h5>
                  <div class="text-sm text-purple-800 space-y-2">
                    <p>1. Скачайте приложение Ipoteka Retail</p>
                    <p>2. Зарегистрируйтесь в приложении</p>
                    <p>3. Выберите раздел "Платежи"</p>
                    <p>4. Найдите "ГУБКИН" в списке организаций</p>
                    <p>5. Введите номер студенческого билета</p>
                    <p>6. Укажите сумму к оплате</p>
                    <p>7. Подтвердите платеж</p>
                  </div>

                  <!-- Кнопка для открытия подробной инструкции -->
                  <div class="mt-4">
                    <button
                      @click="showPaymentInstruction = true"
                      class="inline-flex items-center px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors shadow-lg"
                    >
                      <svg
                        class="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                      Подробная инструкция
                    </button>
                  </div>
                </div>
              </div>

              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-semibold text-gray-900 mb-2">Расчётный счёт</h4>
                <p class="text-gray-700 text-sm font-mono">400110860262697094100350005</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Правила проживания -->
      <div class="bg-white shadow rounded-lg mb-8">
        <div class="px-6 py-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <svg
              class="w-6 h-6 text-red-600 mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Правила проживания в ДПС
          </h2>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Общие обязанности -->
            <div>
              <h3 class="text-lg font-semibold text-green-800 mb-4 flex items-center">
                <svg
                  class="w-5 h-5 text-green-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Общие обязанности
              </h3>
              <ul class="space-y-2 text-sm">
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Соблюдать правила внутреннего распорядка ДПС</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700"
                    >Временная регистрация в ОВВиГ Мирзо-Улугбекского района</span
                  >
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Своевременная оплата за проживание</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Ежедневная уборка в занимаемой комнате</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Уборка мест общего пользования по графику</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Бережное отношение к имуществу и инвентарю</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Выполнение требований сотрудников ДПС</span>
                </li>
              </ul>
            </div>

            <!-- Строго запрещается -->
            <div>
              <h3 class="text-lg font-semibold text-red-800 mb-4 flex items-center">
                <svg
                  class="w-5 h-5 text-red-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
                Строго запрещается
              </h3>
              <ul class="space-y-2 text-sm">
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700"
                    >Хранить, употреблять и распространять запрещённые вещества, оружие и
                    боеприпасы</span
                  >
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700"
                    >Проносить, распивать спиртные напитки и курить в помещениях</span
                  >
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700"
                    >Использовать электрочайники, утюги, электроплиты в жилых помещениях</span
                  >
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Содержать животных и рептилий</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700">Оставлять посторонних лиц на ночлег</span>
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700"
                    >Проводить самовольные переделки и ремонтные работы</span
                  >
                </li>
                <li class="flex items-start space-x-2">
                  <span class="w-1 h-1 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span class="text-gray-700"
                    >Действия и собрания политического, расового, национального или религиозного
                    характера</span
                  >
                </li>
              </ul>
            </div>

            <!-- Контрольно-пропускной режим -->
            <div>
              <h3 class="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                <svg
                  class="w-5 h-5 text-blue-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Режим дня
              </h3>
              <div class="space-y-3">
                <div class="bg-blue-50 rounded-lg p-3">
                  <div class="text-blue-800 font-semibold">21:30</div>
                  <div class="text-blue-700 text-sm">Запрет на выход из ДПС в город</div>
                </div>
                <div class="bg-blue-50 rounded-lg p-3">
                  <div class="text-blue-800 font-semibold">21:50</div>
                  <div class="text-blue-700 text-sm">Крайнее время возвращения в ДПС</div>
                </div>
                <div class="bg-blue-50 rounded-lg p-3">
                  <div class="text-blue-800 font-semibold">22:00</div>
                  <div class="text-blue-700 text-sm">Вечерняя поверка у дежурного</div>
                </div>
                <div class="bg-blue-50 rounded-lg p-3">
                  <div class="text-blue-800 font-semibold">После 22:00</div>
                  <div class="text-blue-700 text-sm">
                    Соблюдение тишины, не включать громко музыку
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Контактная информация -->
      <div class="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg">
        <div class="px-6 py-8 text-center text-white">
          <h2 class="text-2xl font-bold mb-4">Остались вопросы?</h2>
          <p class="mb-6">
            Свяжитесь с администрацией общежития для получения дополнительной информации
          </p>
          <div
            class="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8"
          >
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>+998 71 200-01-56</span>
            </div>
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>info@gubkin.uz</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно с инструкцией по оплате -->
    <PaymentInstructionModal
      :is-open="showPaymentInstruction"
      @close="showPaymentInstruction = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import PaymentInstructionModal from '@/components/common/PaymentInstructionModal.vue'

// Страница информации об общежитии

// Состояние модального окна
const showPaymentInstruction = ref(false)

// Функция для обработки ошибок загрузки изображений
const handleImageError = (event) => {
  const img = event.target
  img.src =
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xMDAgNzBDMTE2LjU2OSA3MCAxMzAgODMuNDMxIDMwIDEwMEMxMzAgMTE2LjU2OSAxMTYuNTY5IDEzMCAxMDAgMTMwQzgzLjQzMSAxMzAgNzAgMTE2LjU2OSA3MCAxMEM3MCA4My40MzEgODMuNDMxIDcwIDEwMCA3MFoiIGZpbGw9IiNEM0Q0RDYiLz4KPHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIwQzIwIDE3LjIzOSAyMi4yMzkgMTUgMjUgMTVDMjcuNzYxIDE1IDMwIDE3LjIzOSAzMCAyMEMzMCAyMi43NjEgMjcuNzYxIDI1IDI1IDI1QzIyLjIzOSAyNSAyMCAyMi43NjEgMjAgMjBaIiBmaWxsPSIjOUI5QkEwIi8+Cjwvc3ZnPgo8L3N2Zz4K'
  img.alt = 'Изображение недоступно'
}
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>
