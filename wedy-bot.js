/**
 * wedy-bot.js — Offline-first interactive WeDy Companion Bot v2 for LEGO WeDo 2.0 Catalog.
 * Features: welcome command cards + ⚡ menu popover, thinking dots + smooth typewriter reveal,
 * rich 5-language dialogues/jokes/tips/quizzes, 4th-wall model spotlight & card peek, live FAB reactions.
 * Zero external dependencies. Supports uk, en, ru, pl, ko.
 */
(function () {
  const POSES = {
    wave: 'icons/wedy-wave.webp',
    builder: 'icons/wedy-builder.webp',
    celebrate: 'icons/wedy-celebrate.webp',
    thinking: 'icons/wedy-thinking.webp',
    roulette: 'icons/wedy-roulette.webp'
  };

  const BOT_I18N = {
    uk: {
      welcome: 'Привіт, Майстер! Я Вейді 🤖 Обери команду нижче або напиши, що хочеш зібрати (наприклад: «динозавр», «робот», «легка модель» або «жарт»)!',
      recommendIntro: 'Ось 3 класні моделі, які ти ще не збирав і не лайкав! Тисни на будь-яку:',
      recommendAllBuilt: 'Вау, ти вже справжній профі! Ось 3 круті моделі для повторення:',
      easyIntro: 'Тримай 3 швидкі й прості моделі — ідеально для розминки на уроці:',
      rouletteLaunch: 'Запускаю Колесо Інструкцій! Тримайся міцніше! 🎡',
      peekLaunch: 'Ходімо! Зараз покажу тобі круту модель прямо на сторінці! 👀',
      peekBubble: 'Гей! Я підглянув, що ти ще не збирав «{title}»! Спробуємо? 👇',
      peekOpenBtn: 'Відкрити 🚀',
      peekNextBtn: 'Іншу 🎲',
      spotlightSay: 'Гей! Ти ще не збирав «{title}» і навіть не лайкав її — спробуємо сьогодні?',
      tipTitle: '⚙️ Секрет інженера WeDo 2.0:',
      progressText: 'Твій ранг: {rankIcon} {rankName}! Зібрано {built} з {total} моделей.',
      progressNext: 'До рангу «{next}» залишилось зібрати ще {n}!',
      progressMax: 'Ти досяг максимального рангу! Справжня легенда WeDo 2.0! 🏆',
      progressFastest: 'Твій рекорд швидкості: ⏱️ {time}!',
      quizIntro: '🧠 Міні-вікторина від Вейді! Обери правильну відповідь:',
      quizRight: '🎉 Точно в ціль! Ти справжній інженер WeDo 2.0!',
      quizWrong: 'Майже! Правильна відповідь: «{answer}». Спробуємо ще питання? 😉',
      quizNextBtn: 'Ще питання 🧠',
      searchFound: 'Ось що я знайшов за запитом «{q}»:',
      searchMore: 'Показати всі результати ({n}) 🔍',
      searchEmpty: 'Хм, за запитом «{q}» нічого не знайшлось 🤔 Спробуй інше слово або покрути Колесо Інструкцій!',
      reactLightTheme: 'Ого, як світло! Режим класу увімкнено ☀️',
      reactFavs: 'Ого, вже {n} улюблених моделей! Гарна колекція ❤️',
      reactFirstBuild: 'Ура! Перший робот готовий! Так тримати 🏆',
      hellos: [
        'Привіт-привіт, Майстер! 👋 Готовий до нової збірки?',
        'Салют, інженере! 🤖 Мої шестерні вже розігріті — що збираємо?',
        'Привіт! 👋 Я тут, щоб підказати круту схему або загадати загадку!'
      ],
      howAreYou: [
        'Батарейки на 100%, маячок світиться, шестерні змащені! 🔋 А в тебе як настрій?',
        'Чудово! Щойно перерахував усі 582 інструкції — жодна не загубилась! 😄',
        'Супер! Мрію, щоб ти сьогодні зібрав якогось крутого динозавра або робота! 🦖'
      ],
      whoAreYou: [
        'Я Вейді — твій робот-помічник із набору LEGO WeDo 2.0! 🧱 Живу прямо в цьому каталозі, знаю всі 582 схеми і обожнюю шестерні!',
        'Мене звати Вейді 🤖 Я зібраний із салатових кубиків і працюю навіть без інтернету, щоб допомагати тобі на уроках робототехніки!'
      ],
      thanks: [
        'Завжди радий допомогти, Майстер! 🛠️ Ти крутий!',
        'Нема за що! Біп-буп — звертайся, коли захочеш нову ідею! ✨',
        'Ой, мій маячок аж засяяв від радості! 🧡 Успіхів зі збіркою!'
      ],
      bored: [
        'Нудно?! Це терміново треба виправити! 🎡 Тисни «Покажи модель» або крути Рулетку — знайдемо щось шалене!',
        'Хм, коли роботам нудно, вони збирають катапульту або робота-сумоїста! 🥊 Давай покрутимо Колесо?'
      ],
      jokes: [
        'Чому робот WeDo 2.0 ніколи не спізнюється на урок? Бо в нього завжди є запасна шестерня часу! ⚙️😄',
        'Що сказав Смартхаб мотору перед стартом? «Тримай оберти, зараз будемо крутити світ!» 🔄',
        'Чому динозавр із LEGO не боїться падінь? Бо його завжди можна перезбирати ще крутішим! 🦕🧱',
        'Яка улюблена музика роботів? Важкий метал і «клац-клац» кубиків! 🎸🤖'
      ],
      tips: [
        'Велика шестерня крутить малу → модель їде ШВИДШЕ, але з меншою силою. Мала крутить велику → модель стає СИЛЬНІШОЮ (ідеально для роботів-сумоїстів!).',
        'Якщо ремінь на шківі прослизає, перевір натяг гумки або перестав шків на один отвір далі.',
        'Фіксуй балки мінімум у ДВОХ точках (штифтами або кутниками), інакше робот розхитається під час руху.',
        'Датчик руху бачить перешкоди на відстані приблизно до 15 см — не став його впритул до землі, щоб він не реагував на стіл.',
        'Датчик нахилу розпізнає 4 напрямки (вперед, назад, ліворуч, праворуч) і тряску — з нього виходить крутий джойстик!',
        'Якщо Смартхаб блимає зеленим і не підключається — натисни кнопку на ньому 1 раз, переконайся що Bluetooth увімкнено, і піднеси ближче до планшета.',
        'Коронна (кутова) шестерня дозволяє передати обертання під кутом 90° — так роблять вертольоти, каруселі та крокуючих роботів.',
        'Для швидкої збірки на уроці шукай категорію «Міні-моделі» або «Моделі без смартхаба»!',
        'Черв’ячна передача (гвинт + зубчасте колесо) робить механізм суперсильним і не дає йому розкрутитися назад!'
      ],
      quizzes: [
        { q: 'Велика шестерня крутить малу шестерню. Що станеться зі швидкістю малої?', options: ['Збільшиться 🚀', 'Зменшиться 🐢', 'Не зміниться'], correct: 0 },
        { q: 'Який датчик WeDo 2.0 визначає, що перед роботом з’явилася перешкода?', options: ['Датчик нахилу', 'Датчик руху (відстані) 👀', 'Мотор'], correct: 1 },
        { q: 'Яка передача найкраще підходить для важкого робота-тягача або сумоїста?', options: ['З малої шестерні на велику (сила) 💪', 'З великої на малу (швидкість)', 'Без шестерень'], correct: 0 },
        { q: 'Через що Смартхаб WeDo 2.0 підключається до планшета чи комп’ютера?', options: ['USB-кабель', 'Bluetooth 📡', 'Wi-Fi роутер'], correct: 1 },
        { q: 'Що робить черв’ячна передача (гвинт + шестерня)?', options: ['Робить модель дуже швидкою', 'Сильно сповільнює і блокує зворотний хід 🔒', 'Світить лампочкою'], correct: 1 },
        { q: 'Скільки портів для підключення моторів і датчиків має Смартхаб WeDo 2.0?', options: ['1 порт', '2 порти 🔌', '4 порти'], correct: 1 }
      ]
    },
    en: {
      welcome: 'Hi, Master Builder! I’m WeDy 🤖 Pick a command below or type what you want to build (like “dinosaur”, “robot”, “easy”, or “joke”)!',
      recommendIntro: 'Here are 3 awesome models you haven’t built or favorited yet! Tap any card:',
      recommendAllBuilt: 'Whoa, you’re already a pro! Here are 3 fun classics to rebuild:',
      easyIntro: 'Here are 3 quick & easy builds — great for a warm-up:',
      rouletteLaunch: 'Spinning the Model Wheel! Hold on tight! 🎡',
      peekLaunch: 'Follow me! Let me point out a cool model right on the page! 👀',
      peekBubble: 'Hey! I noticed you haven’t built “{title}” yet! Wanna try it? 👇',
      peekOpenBtn: 'Open 🚀',
      peekNextBtn: 'Another 🎲',
      spotlightSay: 'Hey! You haven’t built or liked “{title}” yet — wanna try building it today?',
      tipTitle: '⚙️ WeDo 2.0 Engineer Tip:',
      progressText: 'Your rank: {rankIcon} {rankName}! Built {built} of {total} models.',
      progressNext: 'Build {n} more to reach «{next}»!',
      progressMax: 'Max rank reached! You are a true WeDo 2.0 legend! 🏆',
      progressFastest: 'Your fastest build: ⏱️ {time}!',
      quizIntro: '🧠 WeDy’s Mini-Quiz! Pick the right answer:',
      quizRight: '🎉 Spot on! You’re a real WeDo 2.0 engineer!',
      quizWrong: 'So close! The right answer is “{answer}”. Ready for another one? 😉',
      quizNextBtn: 'Next question 🧠',
      searchFound: 'Here’s what I found for “{q}”:',
      searchMore: 'Show all results ({n}) 🔍',
      searchEmpty: 'Hmm, I couldn’t find “{q}” 🤔 Try another word or spin the Model Wheel!',
      reactLightTheme: 'Whoa, bright mode! Ready for the classroom ☀️',
      reactFavs: 'Nice! {n} favorite models already — awesome collection ❤️',
      reactFirstBuild: 'Woohoo! Your very first robot is built! 🏆',
      hellos: [
        'Hello there, Master Builder! 👋 Ready to build something cool?',
        'Heya, engineer! 🤖 My gears are warmed up — what’s next?',
        'Hi! 👋 I’m right here to suggest a build or test your robotics skills!'
      ],
      howAreYou: [
        'Battery at 100%, beacon glowing, gears oiled! 🔋 How are you doing?',
        'Awesome! Just double-checked all 582 guides — every single one is ready! 😄',
        'Feeling super! Hoping we build a dinosaur or a space rover today! 🦖'
      ],
      whoAreYou: [
        'I’m WeDy — your brick-built robotics buddy! 🧱 I live right inside this catalog and know all 582 WeDo 2.0 models.',
        'My name is WeDy 🤖 I work 100% offline to help kids and teachers pick awesome LEGO WeDo 2.0 builds!'
      ],
      thanks: [
        'Anytime, Master Builder! 🛠️ You rock!',
        'Beep-boop, you’re welcome! Tap me whenever you need a fresh idea! ✨',
        'My amber beacon just lit up brighter! 🧡 Happy building!'
      ],
      bored: [
        'Bored?! Emergency! 🎡 Tap “Show on page” or spin the Wheel — let’s find a wild build!',
        'When robots get bored, they build a catapult or a sumo bot! 🥊 Wanna spin the Wheel?'
      ],
      jokes: [
        'Why is a LEGO dinosaur never afraid of falling? Because you can always rebuild it even cooler! 🦕🧱',
        'What did the Smarthub say to the motor? “Keep spinning, we’ve got a class to impress!” 🔄',
        'What’s a robot’s favorite music? Heavy metal and the click-clack of bricks! 🎸🤖'
      ],
      tips: [
        'Big gear driving a small gear = FASTER speed. Small gear driving a big gear = MORE POWER (great for sumo robots!).',
        'If your rubber belt slips on the pulley, try moving one pulley one stud farther to tighten it.',
        'Always lock beams at TWO points with pins or plates so your robot stays sturdy while moving.',
        'The Motion Sensor detects objects up to ~15 cm away — don’t point it straight at the table.',
        'The Tilt Sensor reads 4 directions plus shaking — it makes an awesome handheld joystick!',
        'If the Smarthub won’t pair, press its green button once and keep it close to the tablet with Bluetooth on.',
        'Bevel gears transfer rotation at a 90° angle — super useful for helicopters, carousels, and walkers.',
        'Worm gears slow things down dramatically and lock the axle so it can’t spin backward!'
      ],
      quizzes: [
        { q: 'A big gear drives a small gear. What happens to the small gear’s speed?', options: ['It spins faster 🚀', 'It spins slower 🐢', 'No change'], correct: 0 },
        { q: 'Which WeDo 2.0 sensor detects an obstacle in front of the robot?', options: ['Tilt Sensor', 'Motion Sensor 👀', 'Medium Motor'], correct: 1 },
        { q: 'Which gear setup gives MORE pushing power for a sumo robot?', options: ['Small gear → Big gear 💪', 'Big gear → Small gear', 'No gears'], correct: 0 },
        { q: 'How does the WeDo 2.0 Smarthub connect to your tablet?', options: ['USB cable', 'Bluetooth 📡', 'HDMI'], correct: 1 },
        { q: 'What is special about a worm gear?', options: ['Makes wheels spin super fast', 'Slows down & prevents back-driving 🔒', 'Plays music'], correct: 1 },
        { q: 'How many motor/sensor ports does the WeDo 2.0 Smarthub have?', options: ['1 port', '2 ports 🔌', '4 ports'], correct: 1 }
      ]
    },
    ru: {
      welcome: 'Привет, Мастер! Я Вэйди 🤖 Выбери команду ниже или напиши, что хочешь собрать (например: «динозавр», «робот», «лёгкая» или «шутка»)!',
      recommendIntro: 'Вот 3 классные модели, которые ты ещё не собирал и не лайкал! Жми на любую:',
      recommendAllBuilt: 'Вау, ты уже профи! Вот 3 крутые модели для повторения:',
      easyIntro: 'Держи 3 быстрые и простые модели — супер для разминки:',
      rouletteLaunch: 'Запускаю Колесо Инструкций! Держись крепче! 🎡',
      peekLaunch: 'Пошли! Сейчас покажу тебе крутую модель прямо на странице! 👀',
      peekBubble: 'Эй! Я подглядел, что ты ещё не собирал «{title}»! Попробуем? 👇',
      peekOpenBtn: 'Открыть 🚀',
      peekNextBtn: 'Другую 🎲',
      spotlightSay: 'Эй! Ты ещё не собирал «{title}» и не лайкал её — попробуем сегодня?',
      tipTitle: '⚙️ Секрет инженера WeDo 2.0:',
      progressText: 'Твой ранг: {rankIcon} {rankName}! Собрано {built} из {total} моделей.',
      progressNext: 'До ранга «{next}» осталось собрать ещё {n}!',
      progressMax: 'Максимальный ранг! Ты настоящая легенда WeDo 2.0! 🏆',
      progressFastest: 'Твой рекорд скорости: ⏱️ {time}!',
      quizIntro: '🧠 Мини-викторина от Вэйди! Выбери правильный ответ:',
      quizRight: '🎉 Точно в цель! Ты настоящий инженер WeDo 2.0!',
      quizWrong: 'Почти! Правильный ответ: «{answer}». Сыграем ещё вопрос? 😉',
      quizNextBtn: 'Ещё вопрос 🧠',
      searchFound: 'Вот что я нашёл по запросу «{q}»:',
      searchMore: 'Показать все результаты ({n}) 🔍',
      searchEmpty: 'Хм, по запросу «{q}» ничего не нашлось 🤔 Попробуй другое слово или крути Колесо!',
      reactLightTheme: 'Ого, как светло! Режим класса включён ☀️',
      reactFavs: 'Ого, уже {n} любимых моделей! Классная коллекция ❤️',
      reactFirstBuild: 'Ура! Первый робот собран! Так держать 🏆',
      hellos: [
        'Привет-привет, Мастер! 👋 Готов к новой сборке?',
        'Салют, инженер! 🤖 Мои шестерёнки уже готовы — что строим?',
        'Привет! 👋 Я рядом, чтобы подсказать модель или загадать загадку!'
      ],
      howAreYou: [
        'Батарейки на 100%, маячок светит, шестерни в порядке! 🔋 А у тебя как дела?',
        'Отлично! Только что пересчитал все 582 схемы — ни одна не потерялась! 😄'
      ],
      whoAreYou: [
        'Я Вэйди — твой робот-помощник из мира LEGO WeDo 2.0! 🧱 Знаю все 582 модели и работаю даже офлайн!'
      ],
      thanks: [
        'Всегда рад помочь, Мастер! 🛠️ Ты супер!',
        'Бип-буп, не за что! Обращайся за новыми идеями! ✨'
      ],
      bored: [
        'Скучно?! Срочно исправляем! 🎡 Жми «Покажи на странице» или крути Рулетку!'
      ],
      jokes: [
        'Почему динозавр из LEGO не боится падений? Потому что его всегда можно пересобрать ещё круче! 🦕🧱',
        'Какая любимая музыка у роботов? Тяжёлый металл и «щёлк-щёлк» кубиков! 🎸🤖',
        'Что сказал Смартхаб мотору перед стартом? «Держи обороты, сейчас удивим весь класс!» 🔄'
      ],
      tips: [
        'Большая шестерня крутит малую → быстрее скорость. Малая крутит большую → больше силы (супер для сумо!).',
        'Если ремень на шкиве проскальзывает, переставь шкив на один пин дальше.',
        'Закрепляй балки минимум в двух точках, чтобы робот не развалился на ходу.',
        'Датчик расстояния видит препятствия примерно до 15 см — не направляй его вплотную в стол.',
        'Датчик наклона понимает 4 стороны и тряску — из него выходит отличный джойстик!',
        'Коронная шестерня передаёт вращение под углом 90° — так делают вертолёты и карусели.',
        'Червячная передача сильно замедляет ход и не даёт механизму прокручиваться назад!'
      ],
      quizzes: [
        { q: 'Большая шестерня крутит малую. Что будет со скоростью малой?', options: ['Увеличится 🚀', 'Уменьшится 🐢', 'Не изменится'], correct: 0 },
        { q: 'Какой датчик WeDo 2.0 видит препятствие перед роботом?', options: ['Датчик наклона', 'Датчик движения 👀', 'Мотор'], correct: 1 },
        { q: 'Как подключить Смартхаб WeDo 2.0 к планшету?', options: ['Через USB-кабель', 'Через Bluetooth 📡', 'Через Wi-Fi'], correct: 1 },
        { q: 'Сколько портов для моторов и датчиков у Смартхаба WeDo 2.0?', options: ['1 порт', '2 порта 🔌', '4 порта'], correct: 1 },
        { q: 'Что делает червячная передача?', options: ['Ускоряет колёса', 'Замедляет и блокирует обратный ход 🔒', 'Включает свет'], correct: 1 }
      ]
    },
    pl: {
      welcome: 'Cześć, Mistrzu! Jestem WeDy 🤖 Wybierz polecenie poniżej lub napisz, co chcesz zbudować (np. „dinozaur”, „robot”, „łatwy” lub „żart”)!',
      recommendIntro: 'Oto 3 świetne modele, których jeszcze nie zbudowałeś ani nie polubiłeś! Kliknij dowolny:',
      recommendAllBuilt: 'Wow, jesteś już mistrzem! Oto 3 klasyki do powtórki:',
      easyIntro: 'Oto 3 szybkie i proste modele — idealne na rozgrzewkę:',
      rouletteLaunch: 'Kręcę Kołem Instrukcji! Trzymaj się mocno! 🎡',
      peekLaunch: 'Chodź! Pokażę Ci świetny model prosto na stronie! 👀',
      peekBubble: 'Hej! Zauważyłem, że jeszcze nie budowałeś „{title}”! Spróbujemy? 👇',
      peekOpenBtn: 'Otwórz 🚀',
      peekNextBtn: 'Inny 🎲',
      spotlightSay: 'Hej! Jeszcze nie budowałeś ani nie polubiłeś „{title}” — spróbujemy dziś?',
      tipTitle: '⚙️ Wskazówka inżyniera WeDo 2.0:',
      progressText: 'Twoja ranga: {rankIcon} {rankName}! Zbudowano {built} z {total} modeli.',
      progressNext: 'Zbuduj jeszcze {n}, aby zdobyć rangę „{next}”!',
      progressMax: 'Maksymalna ranga! Jesteś legendą WeDo 2.0! 🏆',
      progressFastest: 'Twój rekord czasu: ⏱️ {time}!',
      quizIntro: '🧠 Mini-quiz od WeDy! Wybierz poprawną odpowiedź:',
      quizRight: '🎉 Strzał w dziesiątkę! Prawdziwy z Ciebie inżynier WeDo 2.0!',
      quizWrong: 'Blisko! Poprawna odpowiedź to: „{answer}”. Spróbujemy kolejne pytanie? 😉',
      quizNextBtn: 'Następne pytanie 🧠',
      searchFound: 'Oto co znalazłem dla „{q}”:',
      searchMore: 'Pokaż wszystkie wyniki ({n}) 🔍',
      searchEmpty: 'Hmm, nic nie znalazłem dla „{q}” 🤔 Spróbuj inne słowo lub zakręć Kołem!',
      reactLightTheme: 'O, jak jasno! Tryb klasowy włączony ☀️',
      reactFavs: 'Super! Już {n} ulubionych modeli ❤️',
      reactFirstBuild: 'Hura! Pierwszy robot gotowy! 🏆',
      hellos: [
        'Cześć, Mistrzu! 👋 Gotowy na nowe budowanie?',
        'Hej, inżynierze! 🤖 Moje koła zębate już się kręcą — co składamy?'
      ],
      howAreYou: [
        'Bateria na 100%, lampka świeci! 🔋 A jak u Ciebie?',
        'Świetnie! Właśnie policzyłem wszystkie 582 modele — żaden nie zginął! 😄'
      ],
      whoAreYou: [
        'Jestem WeDy — Twój robot-pomocnik z klocków LEGO WeDo 2.0! 🧱 Działam nawet offline!'
      ],
      thanks: [
        'Zawsze chętnie pomogę, Mistrzu! 🛠️',
        'Bip-bup, nie ma za co! Kliknij, gdy zechcesz nowy pomysł! ✨'
      ],
      bored: [
        'Nudno?! Czas to zmienić! 🎡 Zakręć Kołem albo kliknij „Pokaż na stronie”!'
      ],
      jokes: [
        'Dlaczego dinozaur z LEGO nie boi się upadków? Bo zawsze można go złożyć jeszcze fajniej! 🦕🧱',
        'Jaka jest ulubiona muzyka robotów? Heavy metal i klikanie klocków! 🎸🤖'
      ],
      tips: [
        'Duże koło zębate napędza małe → większa PRĘDKOŚĆ. Małe napędza duże → większa SIŁA!',
        'Jeśli gumka na kole pasowym ślizga się, odsuń koło pasowe o jeden otwór.',
        'Zawsze łącz belki w co najmniej DWÓCH punktach, żeby robot był stabilny.',
        'Czujnik ruchu wykrywa przeszkody do ok. 15 cm — nie kieruj go prosto w blat stołu.',
        'Czujnik przechyłu rozpoznaje 4 kierunki i potrząsanie — świetny na joystick!'
      ],
      quizzes: [
        { q: 'Duże koło zębate napędza małe. Co stanie się z prędkością małego?', options: ['Przyspieszy 🚀', 'Zwolni 🐢', 'Bez zmian'], correct: 0 },
        { q: 'Który czujnik WeDo 2.0 wykrywa przeszkodę przed robotem?', options: ['Czujnik przechyłu', 'Czujnik ruchu 👀', 'Silnik'], correct: 1 },
        { q: 'Jak SmartHub WeDo 2.0 łączy się z tabletem?', options: ['Kablem USB', 'Przez Bluetooth 📡', 'Przez Wi-Fi'], correct: 1 },
        { q: 'Ile portów na silniki i czujniki ma SmartHub WeDo 2.0?', options: ['1 port', '2 porty 🔌', '4 porty'], correct: 1 }
      ]
    },
    ko: {
      welcome: '안녕, 마스터 빌더! 나는 웨이디야 🤖 아래 메뉴에서 고르거나 만들고 싶은 모델(예: «공룡», «로봇», «쉬운 모델», «농담»)을 입력해 봐!',
      recommendIntro: '아직 조립하거나 좋아요를 누르지 않은 멋진 모델 3가지야! 카드를 눌러봐:',
      recommendAllBuilt: '와, 이미 프로 빌더구나! 다시 만들어도 재밌는 모델 3가지야:',
      easyIntro: '수업 시작에 딱 좋은 빠르고 쉬운 모델 3가지야:',
      rouletteLaunch: '모델 룰렛을 돌릴게! 기대해! 🎡',
      peekLaunch: '따라와! 페이지에서 멋진 모델을 직접 가리켜 줄게! 👀',
      peekBubble: '어이! 아직 «{title}» 안 만들어 봤지? 오늘 도전해 볼까? 👇',
      peekOpenBtn: '열기 🚀',
      peekNextBtn: '다른 모델 🎲',
      spotlightSay: '어이! 아직 «{title}» 조립도 좋아요도 안 했네 — 오늘 만들어 볼까?',
      tipTitle: '⚙️ WeDo 2.0 엔지니어 꿀팁:',
      progressText: '현재 등급: {rankIcon} {rankName}! 총 {total}개 중 {built}개 조립 완료.',
      progressNext: '«{next}» 등급까지 {n}개 남았어!',
      progressMax: '최고 등급 달성! 진짜 WeDo 2.0 전설이야! 🏆',
      progressFastest: '최고 조립 기록: ⏱️ {time}!',
      quizIntro: '🧠 웨이디 미니 퀴즈! 정답을 골라봐:',
      quizRight: '🎉 정답이야! 진짜 WeDo 2.0 엔지니어네!',
      quizWrong: '아쉽다! 정답은 «{answer}»야. 한 문제 더 풀어볼래? 😉',
      quizNextBtn: '다음 문제 🧠',
      searchFound: '«{q}» 검색 결과야:',
      searchMore: '전체 결과 보기 ({n}) 🔍',
      searchEmpty: '음, «{q}»에 맞는 모델이 없네 🤔 다른 단어를 입력하거나 룰렛을 돌려봐!',
      reactLightTheme: '와, 환해졌다! 교실 모드 켜짐 ☀️',
      reactFavs: '멋져! 벌써 즐겨찾기 {n}개 모았어 ❤️',
      reactFirstBuild: '야호! 첫 번째 로봇 완성! 🏆',
      hellos: [
        '안녕, 마스터 빌더! 👋 오늘은 어떤 로봇을 만들어 볼까?',
        '반가워, 엔지니어! 🤖 내 기어는 이미 준비 완료야!'
      ],
      howAreYou: [
        '배터리 100%, 안테나 반짝반짝! 🔋 너는 어때?',
        '최고야! 방금 582개 설명서를 다 확인했어! 😄'
      ],
      whoAreYou: [
        '나는 웨이디 — LEGO WeDo 2.0 카탈로그에 사는 오프라인 로봇 친구야! 🧱'
      ],
      thanks: [
        '언제든 도와줄게, 마스터! 🛠️',
        '삐빅! 천만에! 새 아이디어가 필요하면 언제든 불러줘! ✨'
      ],
      bored: [
        '심심해?! 비상사태야! 🎡 룰렛을 돌리거나 «페이지에서 보기»를 눌러봐!'
      ],
      jokes: [
        '레고 공룡이 넘어져도 안 무서워하는 이유는? 더 멋지게 다시 조립하면 되니까! 🦕🧱',
        '로봇이 제일 좋아하는 음악은? 헤비메탈과 브릭 딸깍 소리! 🎸🤖'
      ],
      tips: [
        '큰 기어가 작은 기어를 돌리면 속도가 빨라지고, 작은 기어가 큰 기어를 돌리면 힘이 세져요!',
        '고무줄 벨트가 미끄러지면 풀리를 한 칸 더 멀리 배치해 보세요.',
        '빔은 최소 두 군데 이상 고정해야 로봇이 흔들리지 않고 튼튼해요.',
        '모션 센서는 약 15cm 앞의 물체를 감지해요 — 바닥을 바로 향하지 않게 달아주세요.',
        '틸트 센서는 4방향 기울기와 흔들림을 인식해서 멋진 조이스틱을 만들 수 있어요!'
      ],
      quizzes: [
        { q: '큰 기어가 작은 기어를 돌리면 작은 기어의 속도는 어떻게 될까요?', options: ['더 빨라진다 🚀', '더 느려진다 🐢', '변하지 않는다'], correct: 0 },
        { q: '로봇 앞의 장애물을 감지하는 WeDo 2.0 센서는?', options: ['틸트 센서', '모션 센서 👀', '모터'], correct: 1 },
        { q: 'WeDo 2.0 스마트 허브는 태블릿과 어떻게 연결될까요?', options: ['USB 케이블', '블루투스(Bluetooth) 📡', 'HDMI'], correct: 1 },
        { q: 'WeDo 2.0 스마트 허브에는 모터/센서 포트가 몇 개 있을까요?', options: ['1개', '2개 🔌', '4개'], correct: 1 }
      ]
    }
  };

  let deps = null;
  let isOpen = false;
  let isMenuOpen = false;
  let tipIndex = 0;
  let quizIndex = 0;
  let hasGreeted = false;
  let activeTyping = null;
  let fabToastTimer = null;
  let peekDismissTimer = null;
  let activePeekCard = null;
  let activePeekEl = null;
  const shownReactions = new Set();

  const $ = (id) => document.getElementById(id);

  function getLang() {
    return (typeof LegoStore !== 'undefined' && LegoStore.getLang()) || 'uk';
  }

  function bt(key) {
    const lang = getLang();
    return (BOT_I18N[lang] && BOT_I18N[lang][key]) || BOT_I18N.uk[key] || key;
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function setPose(pose) {
    const img = $('wedyChatAvatar');
    if (!img || !POSES[pose]) return;
    if (img.getAttribute('data-pose') !== pose) {
      img.src = POSES[pose];
      img.setAttribute('data-pose', pose);
    }
    img.classList.remove('wedy-pop');
    void img.offsetWidth;
    img.classList.add('wedy-pop');
  }

  function scrollMessages() {
    const box = $('wedyChatMessages');
    if (box) box.scrollTop = box.scrollHeight;
  }

  function flushActiveTyping() {
    if (!activeTyping) return;
    const cur = activeTyping;
    activeTyping = null;
    cur.finishNow();
  }

  function appendUserMessage(text) {
    flushActiveTyping();
    const box = $('wedyChatMessages');
    if (!box) return;
    const msg = document.createElement('div');
    msg.className = 'wedy-msg wedy-msg--user';
    const p = document.createElement('div');
    p.className = 'wedy-msg-text';
    p.textContent = text;
    msg.appendChild(p);
    box.appendChild(msg);
    scrollMessages();
  }

  function botReply({ pose = 'wave', text = '', extraEl = null, instant = false, onDone = null }) {
    flushActiveTyping();
    const box = $('wedyChatMessages');
    if (!box) return;

    const skipAnim = instant || prefersReducedMotion();

    const showFinalBubble = () => {
      setPose(pose);
      const msg = document.createElement('div');
      msg.className = 'wedy-msg wedy-msg--bot';
      const p = document.createElement('div');
      p.className = 'wedy-msg-text';
      msg.appendChild(p);
      box.appendChild(msg);

      if (skipAnim || !text) {
        p.textContent = text;
        if (extraEl) {
          extraEl.classList.add('wedy-extra-in');
          msg.appendChild(extraEl);
        }
        scrollMessages();
        if (onDone) onDone();
        return;
      }

      // Smooth character reveal over ~850ms; click bubble to finish immediately
      const duration = Math.min(1000, Math.max(650, text.length * 10));
      const startTime = performance.now();
      let rafId = null;
      let done = false;

      const complete = () => {
        if (done) return;
        done = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (activeTyping && activeTyping.finishNow === complete) activeTyping = null;
        p.textContent = text;
        if (extraEl && !extraEl.parentNode) {
          extraEl.classList.add('wedy-extra-in');
          msg.appendChild(extraEl);
        }
        scrollMessages();
        if (onDone) onDone();
      };

      activeTyping = { finishNow: complete };
      msg.addEventListener('click', complete, { once: true });

      const step = (now) => {
        if (done) return;
        const progress = Math.min(1, (now - startTime) / duration);
        const count = Math.max(1, Math.floor(progress * text.length));
        p.textContent = text.slice(0, count);
        scrollMessages();
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          complete();
        }
      };
      rafId = requestAnimationFrame(step);
    };

    if (skipAnim) {
      showFinalBubble();
      return;
    }

    // Step 1: Thinking pose + animated 3 dots for ~800ms
    setPose('thinking');
    const typingEl = document.createElement('div');
    typingEl.className = 'wedy-msg wedy-msg--bot wedy-msg--typing';
    typingEl.innerHTML = '<span class="wedy-typing-dots" aria-hidden="true"><span></span><span></span><span></span></span>';
    box.appendChild(typingEl);
    scrollMessages();

    let cancelled = false;
    const timer = setTimeout(() => {
      if (cancelled) return;
      typingEl.remove();
      activeTyping = null;
      showFinalBubble();
    }, 820);

    activeTyping = {
      finishNow: () => {
        if (cancelled) return;
        cancelled = true;
        clearTimeout(timer);
        typingEl.remove();
        setPose(pose);
        const msg = document.createElement('div');
        msg.className = 'wedy-msg wedy-msg--bot';
        const p = document.createElement('div');
        p.className = 'wedy-msg-text';
        p.textContent = text;
        msg.appendChild(p);
        if (extraEl) {
          extraEl.classList.add('wedy-extra-in');
          msg.appendChild(extraEl);
        }
        box.appendChild(msg);
        scrollMessages();
        if (onDone) onDone();
      }
    };
  }

  function buildWelcomeMenuGrid() {
    const grid = document.createElement('div');
    grid.className = 'wedy-welcome-grid';
    const items = [
      { action: 'recommend', key: 'wedy_chip_recommend' },
      { action: 'peek', key: 'wedy_chip_peek' },
      { action: 'roulette', key: 'wedy_chip_roulette' },
      { action: 'tip', key: 'wedy_chip_tip' },
      { action: 'progress', key: 'wedy_chip_progress' },
      { action: 'quiz', key: 'wedy_chip_quiz' }
    ];
    items.forEach((it) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wedy-welcome-card';
      btn.dataset.action = it.action;
      btn.dataset.i18n = it.key;
      btn.textContent = deps.t(it.key);
      btn.addEventListener('click', () => triggerCommand(it.action));
      grid.appendChild(btn);
    });
    return grid;
  }

  function buildModelCards(items) {
    const wrap = document.createElement('div');
    wrap.className = 'wedy-model-list';
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wedy-model-card';

      const thumb = document.createElement('div');
      thumb.className = 'wedy-model-thumb';
      if (item.i) {
        const img = document.createElement('img');
        img.src = item.i;
        img.alt = deps.getLocalized(item.t);
        img.loading = 'lazy';
        thumb.appendChild(img);
      } else {
        thumb.textContent = '📋';
      }

      const info = document.createElement('div');
      info.className = 'wedy-model-info';
      const title = document.createElement('div');
      title.className = 'wedy-model-title';
      title.textContent = deps.getLocalized(item.t);
      const cat = document.createElement('div');
      cat.className = 'wedy-model-cat';
      cat.textContent = deps.getLocalizedCat(item.c);
      info.appendChild(title);
      info.appendChild(cat);

      const arrow = document.createElement('span');
      arrow.className = 'wedy-model-arrow';
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');

      btn.appendChild(thumb);
      btn.appendChild(info);
      btn.appendChild(arrow);

      btn.addEventListener('click', () => {
        close();
        if (deps && deps.openModal) deps.openModal(item);
      });
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function getFreshPool(excludeId) {
    if (typeof LEGO_DATA === 'undefined') return [];
    const online = LEGO_DATA.filter((item) => /^https?:\/\//i.test(item.p || ''));
    const fresh = online.filter(
      (item) => item.p !== excludeId && !LegoStore.isBuilt(item.p) && !LegoStore.isFavorite(item.p)
    );
    if (fresh.length > 0) return fresh;
    const unbuilt = online.filter((item) => item.p !== excludeId && !LegoStore.isBuilt(item.p));
    if (unbuilt.length > 0) return unbuilt;
    return online.filter((item) => item.p !== excludeId);
  }

  function pickFreshModel(excludeId) {
    const pool = getFreshPool(excludeId);
    if (pool.length === 0) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function clearPagePeek() {
    if (peekDismissTimer) {
      clearTimeout(peekDismissTimer);
      peekDismissTimer = null;
    }
    if (activePeekCard) {
      activePeekCard.classList.remove('wedy-peek-highlight');
      activePeekCard = null;
    }
    if (activePeekEl) {
      activePeekEl.remove();
      activePeekEl = null;
    }
  }

  function peekOnPage(excludeId) {
    clearPagePeek();
    // Look for a currently visible card in the DOM that is fresh (!built && !fav)
    let cards = Array.from(document.querySelectorAll('#homeView:not(.hidden) .card, #gridView:not(.hidden) .card'));
    if (cards.length === 0 && deps && deps.switchView) {
      deps.switchView('home', 'home', '🏠');
      cards = Array.from(document.querySelectorAll('#homeView .card'));
    }

    const freshCards = cards.filter((card) => {
      const id = card.dataset.id;
      if (!id || id === excludeId) return false;
      return /^https?:\/\//i.test(id) && !LegoStore.isBuilt(id) && !LegoStore.isFavorite(id);
    });

    const pool = freshCards.length > 0 ? freshCards : cards.filter((c) => c.dataset.id && c.dataset.id !== excludeId);
    if (pool.length === 0) return;

    const targetCard = pool[Math.floor(Math.random() * pool.length)];
    const item = typeof LEGO_DATA !== 'undefined' ? LEGO_DATA.find((x) => x.p === targetCard.dataset.id) : null;
    if (!item) return;

    activePeekCard = targetCard;
    targetCard.classList.add('wedy-peek-highlight');
    targetCard.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center', inline: 'center' });

    const peek = document.createElement('div');
    peek.className = 'wedy-page-peek';
    peek.setAttribute('role', 'status');
    const title = deps.getLocalized(item.t);
    peek.innerHTML = `
      <img src="${POSES.roulette}" alt="WeDy" class="wedy-page-peek-img">
      <div class="wedy-page-peek-body">
        <div class="wedy-page-peek-text"></div>
        <div class="wedy-page-peek-actions">
          <button type="button" class="btn btn--primary wedy-peek-open"></button>
          <button type="button" class="btn wedy-peek-next"></button>
          <button type="button" class="wedy-peek-close">&times;</button>
        </div>
      </div>
    `;
    peek.querySelector('.wedy-page-peek-text').textContent = bt('peekBubble').replace('{title}', title);
    peek.querySelector('.wedy-peek-open').textContent = bt('peekOpenBtn');
    peek.querySelector('.wedy-peek-next').textContent = bt('peekNextBtn');
    peek.querySelector('.wedy-peek-close').setAttribute('aria-label', deps.t('aria_close'));

    peek.querySelector('.wedy-peek-open').addEventListener('click', () => {
      clearPagePeek();
      if (deps && deps.openModal) deps.openModal(item);
    });
    peek.querySelector('.wedy-peek-next').addEventListener('click', () => {
      peekOnPage(item.p);
    });
    peek.querySelector('.wedy-peek-close').addEventListener('click', clearPagePeek);

    document.body.appendChild(peek);
    activePeekEl = peek;

    peekDismissTimer = setTimeout(clearPagePeek, 12000);
  }

  function showFabToast(message, pose = 'celebrate', reactionKey = null) {
    if (reactionKey) {
      if (shownReactions.has(reactionKey)) return;
      shownReactions.add(reactionKey);
    }
    const toast = $('wedyFabToast');
    const fabImg = document.querySelector('#wedyChatFab .wedy-fab-img');
    if (!toast || isOpen) return;

    toast.textContent = message;
    toast.classList.add('visible');
    if (fabImg && POSES[pose]) fabImg.src = POSES[pose];

    if (fabToastTimer) clearTimeout(fabToastTimer);
    fabToastTimer = setTimeout(() => {
      toast.classList.remove('visible');
      if (fabImg) fabImg.src = POSES.wave;
    }, 4200);
  }

  function notifyReaction(type, payload) {
    if (type === 'light-theme') {
      showFabToast(bt('reactLightTheme'), 'wave', 'light-theme');
    } else if (type === 'fav-milestone') {
      showFabToast(bt('reactFavs').replace('{n}', payload), 'celebrate', 'fav-3');
    } else if (type === 'first-build') {
      showFabToast(bt('reactFirstBuild'), 'celebrate', 'first-build');
    }
  }

  function actionRecommend() {
    const fresh = getFreshPool();
    const isFresh = fresh.length >= 3;
    const pool = isFresh ? fresh : (typeof LEGO_DATA !== 'undefined' ? LEGO_DATA : []);
    const picked = [...pool].sort(() => 0.5 - Math.random()).slice(0, 3);
    botReply({
      pose: 'builder',
      text: isFresh ? bt('recommendIntro') : bt('recommendAllBuilt'),
      extraEl: buildModelCards(picked)
    });
  }

  function actionEasy() {
    if (typeof LEGO_DATA === 'undefined') return;
    const easy = LEGO_DATA.filter(
      (item) =>
        /^https?:\/\//i.test(item.p || '') &&
        item.ac &&
        (item.ac.includes('Міні-моделі') || item.ac.includes('Моделі без смартхаба'))
    );
    const picked = [...easy].sort(() => 0.5 - Math.random()).slice(0, 3);
    botReply({
      pose: 'builder',
      text: bt('easyIntro'),
      extraEl: buildModelCards(picked)
    });
  }

  function actionPeek() {
    botReply({
      pose: 'roulette',
      text: bt('peekLaunch'),
      onDone: () => {
        setTimeout(() => {
          close();
          peekOnPage();
        }, 380);
      }
    });
  }

  function actionRoulette() {
    botReply({
      pose: 'roulette',
      text: bt('rouletteLaunch'),
      onDone: () => {
        setTimeout(() => {
          close();
          if (deps && deps.startRoulette) deps.startRoulette(null);
        }, 380);
      }
    });
  }

  function actionTip() {
    const tips = bt('tips');
    const tip = tips[tipIndex % tips.length];
    tipIndex += 1;
    botReply({
      pose: 'builder',
      text: bt('tipTitle') + '\n' + tip
    });
  }

  function actionProgress() {
    const built = LegoStore.getBuiltItems().length;
    const total = typeof LEGO_DATA !== 'undefined' ? LEGO_DATA.length : 582;
    const rankInfo = LegoStore.getRankInfo();
    const rankName = deps.t('rank_' + rankInfo.current.id);

    let msg = bt('progressText')
      .replace('{rankIcon}', rankInfo.current.icon)
      .replace('{rankName}', rankName)
      .replace('{built}', built)
      .replace('{total}', total);

    if (rankInfo.next) {
      msg += '\n' + bt('progressNext')
        .replace('{n}', rankInfo.remaining)
        .replace('{next}', deps.t('rank_' + rankInfo.next.id));
    } else {
      msg += '\n' + bt('progressMax');
    }

    if (LegoStore.getBuildTimes) {
      const times = Object.values(LegoStore.getBuildTimes()).filter((v) => v > 0);
      if (times.length > 0) {
        const fastest = Math.min(...times);
        const mm = String(Math.floor(fastest / 60)).padStart(2, '0');
        const ss = String(fastest % 60).padStart(2, '0');
        msg += '\n' + bt('progressFastest').replace('{time}', mm + ':' + ss);
      }
    }

    botReply({
      pose: built > 0 ? 'celebrate' : 'builder',
      text: msg
    });
  }

  function actionQuiz() {
    const quizzes = bt('quizzes');
    const item = quizzes[quizIndex % quizzes.length];
    quizIndex += 1;

    const wrap = document.createElement('div');
    wrap.className = 'wedy-quiz-options';

    let answered = false;
    item.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wedy-quiz-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        wrap.querySelectorAll('.wedy-quiz-btn').forEach((b, i) => {
          b.disabled = true;
          if (i === item.correct) b.classList.add('is-correct');
          else if (i === idx) b.classList.add('is-wrong');
        });

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'wedy-inline-cta';
        nextBtn.textContent = bt('quizNextBtn');
        nextBtn.addEventListener('click', actionQuiz);

        if (idx === item.correct) {
          if (deps && deps.triggerConfetti) deps.triggerConfetti();
          botReply({ pose: 'celebrate', text: bt('quizRight'), extraEl: nextBtn });
        } else {
          botReply({
            pose: 'thinking',
            text: bt('quizWrong').replace('{answer}', item.options[item.correct]),
            extraEl: nextBtn
          });
        }
      });
      wrap.appendChild(btn);
    });

    botReply({
      pose: 'thinking',
      text: bt('quizIntro') + '\n' + item.q,
      extraEl: wrap
    });
  }

  function setMenuOpen(openState) {
    isMenuOpen = openState;
    const popover = $('wedyMenuPopover');
    const toggleBtn = $('wedyMenuToggle');
    if (popover) popover.hidden = !openState;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', openState ? 'true' : 'false');
  }

  function triggerCommand(act) {
    setMenuOpen(false);
    if (act === 'recommend') actionRecommend();
    else if (act === 'peek') actionPeek();
    else if (act === 'roulette') actionRoulette();
    else if (act === 'tip') actionTip();
    else if (act === 'progress') actionProgress();
    else if (act === 'quiz') actionQuiz();
  }

  function handleQuery(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;
    setMenuOpen(false);
    appendUserMessage(text);

    const low = text.toLowerCase();

    if (/^(привіт|привет|хай|салют|вітаю|hi|hello|hey|cześć|hej|안녕)/i.test(low)) {
      botReply({ pose: 'wave', text: pickRandom(bt('hellos')) });
      return;
    }
    if (/(як справ|как дел|how are you|jak się masz|잘 지내)/i.test(low)) {
      botReply({ pose: 'celebrate', text: pickRandom(bt('howAreYou')) });
      return;
    }
    if (/(хто ти|кто ты|who are you|kim jesteś|누구)/i.test(low)) {
      botReply({ pose: 'wave', text: pickRandom(bt('whoAreYou')) });
      return;
    }
    if (/(дякую|спасиб|круто|супер|клас|thanks|thank you|awesome|cool|dzięki|고마워|최고)/i.test(low)) {
      botReply({ pose: 'celebrate', text: pickRandom(bt('thanks')) });
      return;
    }
    if (/(нудно|скучно|bored|nudno|심심)/i.test(low)) {
      botReply({ pose: 'roulette', text: pickRandom(bt('bored')) });
      return;
    }
    if (/(жарт|анекдот|пожарт|шутк|пошут|joke|funny|żart|농담)/i.test(low)) {
      botReply({ pose: 'celebrate', text: pickRandom(bt('jokes')) });
      return;
    }
    if (/(покажи|на сторінц|на страниц|show on page|pokaż|페이지)/i.test(low)) {
      actionPeek();
      return;
    }
    if (/(рулетк|колес|випадк|случайн|random|wheel|losuj|룰렛|랜덤)/i.test(low)) {
      actionRoulette();
      return;
    }
    if (/(легк|прост|швидк|быстр|без смартхаб|easy|quick|mini|łatw|szybk|쉬운)/i.test(low)) {
      actionEasy();
      return;
    }
    if (/(порад|посовет|recommend|suggest|poleć|추천|що зібрат|что собрат|what to build)/i.test(low)) {
      actionRecommend();
      return;
    }
    if (/(секрет|порада|совет|tip|trick|wskazówk|꿀팁|датчик|sensor|шестерн|gear)/i.test(low)) {
      actionTip();
      return;
    }
    if (/(ранг|прогрес|скільки|сколько|progress|rank|ranga|등급|기록)/i.test(low)) {
      actionProgress();
      return;
    }
    if (/(вікторин|викторин|quiz|тест|퀴즈)/i.test(low)) {
      actionQuiz();
      return;
    }

    if (typeof LEGO_DATA !== 'undefined') {
      const matches = LEGO_DATA.filter((item) => {
        const tLocal = deps.getLocalized(item.t).toLowerCase();
        const tAll = item.t ? Object.values(item.t).join(' ').toLowerCase() : '';
        const cats = (item.ac || []).map((c) => deps.getLocalizedCat(c).toLowerCase()).join(' ');
        const rawCats = (item.ac || []).join(' ').toLowerCase();
        return tLocal.includes(low) || tAll.includes(low) || cats.includes(low) || rawCats.includes(low);
      });

      if (matches.length > 0) {
        const container = document.createElement('div');
        container.appendChild(buildModelCards(matches.slice(0, 3)));
        if (matches.length > 3) {
          const moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = 'wedy-inline-cta';
          moreBtn.textContent = bt('searchMore').replace('{n}', matches.length);
          moreBtn.addEventListener('click', () => {
            close();
            if (deps && deps.runSearch) deps.runSearch(text);
          });
          container.appendChild(moreBtn);
        }
        botReply({
          pose: 'celebrate',
          text: bt('searchFound').replace('{q}', text),
          extraEl: container
        });
        return;
      }
    }

    const spinBtn = document.createElement('button');
    spinBtn.type = 'button';
    spinBtn.className = 'wedy-inline-cta';
    spinBtn.textContent = deps.t('btn_random');
    spinBtn.addEventListener('click', actionRoulette);
    botReply({
      pose: 'thinking',
      text: bt('searchEmpty').replace('{q}', text),
      extraEl: spinBtn
    });
  }

  function open() {
    const panel = $('wedyChatPanel');
    const fab = $('wedyChatFab');
    const toast = $('wedyFabToast');
    if (toast) toast.classList.remove('visible');
    if (!panel) return;
    isOpen = true;
    panel.classList.add('active');
    panel.setAttribute('aria-hidden', 'false');
    if (fab) fab.setAttribute('aria-expanded', 'true');

    if (!hasGreeted) {
      hasGreeted = true;
      botReply({
        pose: 'wave',
        text: bt('welcome'),
        extraEl: buildWelcomeMenuGrid(),
        instant: true
      });
    }

    const input = $('wedyChatInput');
    if (input) setTimeout(() => input.focus(), 120);
  }

  function close() {
    const panel = $('wedyChatPanel');
    const fab = $('wedyChatFab');
    setMenuOpen(false);
    if (!panel) return;
    isOpen = false;
    panel.classList.remove('active');
    panel.setAttribute('aria-hidden', 'true');
    if (fab) fab.setAttribute('aria-expanded', 'false');
  }

  function toggle() {
    if (isOpen) close();
    else open();
  }

  function refreshLang() {
    const box = $('wedyChatMessages');
    if (box && box.children.length === 1 && hasGreeted) {
      const firstText = box.querySelector('.wedy-msg--bot .wedy-msg-text');
      if (firstText) firstText.textContent = bt('welcome');
      box.querySelectorAll('.wedy-welcome-card[data-i18n]').forEach((btn) => {
        btn.textContent = deps.t(btn.dataset.i18n);
      });
    }
  }

  function init(options) {
    deps = options;
    const fab = $('wedyChatFab');
    const closeBtn = $('wedyChatClose');
    const form = $('wedyChatForm');
    const input = $('wedyChatInput');
    const menuToggle = $('wedyMenuToggle');

    if (fab) fab.addEventListener('click', toggle);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (menuToggle) {
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!isMenuOpen);
      });
    }

    document.querySelectorAll('.wedy-menu-item').forEach((btn) => {
      btn.addEventListener('click', () => triggerCommand(btn.dataset.action));
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        handleQuery(val);
      });
    }

    const chatPanel = $('wedyChatPanel');
    if (chatPanel) {
      chatPanel.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || !isOpen) return;
        const focusable = Array.from(chatPanel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
          .filter(el => !el.disabled && el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !chatPanel.contains(document.activeElement)) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last || !chatPanel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (isMenuOpen) {
          setMenuOpen(false);
        } else if (isOpen) {
          close();
          if (fab) fab.focus();
        } else if (activePeekEl) {
          clearPagePeek();
        }
      }
    });
  }

  window.WeDyBot = {
    init,
    open,
    close,
    toggle,
    refreshLang,
    pickFreshModel,
    peekOnPage,
    notifyReaction,
    getSpotlightText: (title) => bt('spotlightSay').replace('{title}', title),
    POSES
  };
})();
