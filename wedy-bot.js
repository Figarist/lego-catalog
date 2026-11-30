/**
 * wedy-bot.js — Offline-first interactive WeDy Companion Bot for LEGO WeDo 2.0 Catalog.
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
      welcome: 'Привіт, Майстер! Я Вейді 🤖 Обери кнопку нижче або напиши, що хочеш зібрати (наприклад: «динозавр», «робот», «машинка», «без смартхаба»)!',
      recommendIntro: 'Ось 3 класні моделі, які ти ще не збирав! Тисни на будь-яку:',
      recommendAllBuilt: 'Вау, ти зібрав майже все! Ось 3 круті моделі для повторення:',
      rouletteLaunch: 'Запускаю Колесо Інструкцій! Тримайся міцніше! 🎡',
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
      helloReply: 'Привіт-привіт! 👋 Я завжди поруч, щоб підказати модель або поділитися інженерним секретом!',
      openModelBtn: 'Відкрити',
      tips: [
        'Велика шестерня крутить малу → модель їде ШВИДШЕ, але з меншою силою. Мала крутить велику → модель стає СИЛЬНІШОЮ (ідеально для роботів-сумоїстів!).',
        'Якщо ремінь на шківі прослизає, перевір натяг гумки або перестав шків на один отвір далі.',
        'Фіксуй балки мінімум у ДВОХ точках (штифтами або кутниками), інакше робот розхитається під час руху.',
        'Датчик руху бачить перешкоди на відстані приблизно до 15 см — не став його впритул до землі, щоб він не реагував на стіл.',
        'Датчик нахилу розпізнає 4 напрямки (вперед, назад, ліворуч, праворуч) і тряску — з нього виходить крутий джойстик!',
        'Якщо Смартхаб блимає зеленим і не підключається — натисни кнопку на ньому 1 раз, переконайся що Bluetooth увімкнено, і піднеси ближче до планшета.',
        'Коронна (кутова) шестерня дозволяє передати обертання під кутом 90° — так роблять вертольоти, каруселі та крокуючих роботів.',
        'Для швидкої збірки на уроці шукай категорію «Міні-моделі» або «Моделі без смартхаба»!'
      ],
      quizzes: [
        {
          q: 'Велика шестерня крутить малу шестерню. Що станеться зі швидкістю малої?',
          options: ['Збільшиться 🚀', 'Зменшиться 🐢', 'Не зміниться'],
          correct: 0
        },
        {
          q: 'Який датчик WeDo 2.0 визначає, що перед роботом з’явилася перешкода?',
          options: ['Датчик нахилу', 'Датчик руху (відстані) 👀', 'Мотор'],
          correct: 1
        },
        {
          q: 'Яка передача найкраще підходить для важкого робота-тягача або сумоїста?',
          options: ['З малої шестерні на велику (сила) 💪', 'З великої на малу (швидкість)', 'Без шестерень'],
          correct: 0
        },
        {
          q: 'Через що Смартхаб WeDo 2.0 підключається до планшета чи комп’ютера?',
          options: ['USB-кабель', 'Bluetooth 📡', 'Wi-Fi роутер'],
          correct: 1
        },
        {
          q: 'Що робить черв’ячна передача (гвинт + шестерня)?',
          options: ['Робить модель дуже швидкою', 'Сильно сповільнює і блокує зворотний хід 🔒', 'Світить лампочкою'],
          correct: 1
        }
      ]
    },
    en: {
      welcome: 'Hi, Master Builder! I’m WeDy 🤖 Tap a quick button below or type what you want to build (like “dinosaur”, “robot”, “car”, or “mini”)!',
      recommendIntro: 'Here are 3 awesome models you haven’t built yet! Tap any card:',
      recommendAllBuilt: 'Whoa, you built almost everything! Here are 3 fun classics to rebuild:',
      rouletteLaunch: 'Spinning the Model Wheel! Hold on tight! 🎡',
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
      helloReply: 'Hello there! 👋 I’m always here to help you pick a cool build or share a robotics tip!',
      openModelBtn: 'Open',
      tips: [
        'Big gear driving a small gear = FASTER speed. Small gear driving a big gear = MORE POWER (great for sumo robots!).',
        'If your rubber belt slips on the pulley, try moving one pulley one stud farther to tighten it.',
        'Always lock beams at TWO points with pins or plates so your robot stays sturdy while moving.',
        'The Motion Sensor detects objects up to ~15 cm away — don’t point it straight at the table.',
        'The Tilt Sensor reads 4 directions plus shaking — it makes an awesome handheld joystick!',
        'If the Smarthub won’t pair, press its green button once and keep it close to the tablet with Bluetooth on.',
        'Bevel gears transfer rotation at a 90° angle — super useful for helicopters, carousels, and walkers.'
      ],
      quizzes: [
        {
          q: 'A big gear drives a small gear. What happens to the small gear’s speed?',
          options: ['It spins faster 🚀', 'It spins slower 🐢', 'No change'],
          correct: 0
        },
        {
          q: 'Which WeDo 2.0 sensor detects an obstacle in front of the robot?',
          options: ['Tilt Sensor', 'Motion Sensor 👀', 'Medium Motor'],
          correct: 1
        },
        {
          q: 'Which gear setup gives MORE pushing power for a sumo robot?',
          options: ['Small gear → Big gear 💪', 'Big gear → Small gear', 'No gears'],
          correct: 0
        },
        {
          q: 'How does the WeDo 2.0 Smarthub connect to your tablet?',
          options: ['USB cable', 'Bluetooth 📡', 'HDMI'],
          correct: 1
        },
        {
          q: 'What is special about a worm gear?',
          options: ['Makes wheels spin super fast', 'Slows down & prevents back-driving 🔒', 'Plays music'],
          correct: 1
        }
      ]
    },
    ru: {
      welcome: 'Привет, Мастер! Я Вэйди 🤖 Нажми кнопку ниже или напиши, что хочешь собрать (например: «динозавр», «робот», «машинка»)!',
      recommendIntro: 'Вот 3 классные модели, которые ты ещё не собирал! Жми на любую:',
      recommendAllBuilt: 'Вау, ты собрал почти всё! Вот 3 крутые модели для повторения:',
      rouletteLaunch: 'Запускаю Колесо Инструкций! Держись крепче! 🎡',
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
      helloReply: 'Привет-привет! 👋 Я всегда рядом, чтобы подсказать модель или секрет сборки!',
      openModelBtn: 'Открыть',
      tips: [
        'Большая шестерня крутит малую → быстрее скорость. Малая крутит большую → больше силы (супер для сумо!).',
        'Если ремень на шкиве проскальзывает, переставь шкив на один пин дальше.',
        'Закрепляй балки минимум в двух точках, чтобы робот не развалился на ходу.',
        'Датчик расстояния видит препятствия примерно до 15 см — не направляй его вплотную в стол.',
        'Датчик наклона понимает 4 стороны и тряску — из него выходит отличный джойстик!',
        'Коронная шестерня передаёт вращение под углом 90° — так делают вертолёты и карусели.'
      ],
      quizzes: [
        {
          q: 'Большая шестерня крутит малую. Что будет со скоростью малой?',
          options: ['Увеличится 🚀', 'Уменьшится 🐢', 'Не изменится'],
          correct: 0
        },
        {
          q: 'Какой датчик WeDo 2.0 видит препятствие перед роботом?',
          options: ['Датчик наклона', 'Датчик движения 👀', 'Мотор'],
          correct: 1
        },
        {
          q: 'Как подключить Смартхаб WeDo 2.0 к планшету?',
          options: ['Через USB-кабель', 'Через Bluetooth 📡', 'Через Wi-Fi'],
          correct: 1
        }
      ]
    },
    pl: {
      welcome: 'Cześć, Mistrzu! Jestem WeDy 🤖 Kliknij przycisk poniżej lub napisz, co chcesz zbudować (np. „dinozaur”, „robot”, „samochód”)!',
      recommendIntro: 'Oto 3 świetne modele, których jeszcze nie zbudowałeś! Kliknij dowolny:',
      recommendAllBuilt: 'Wow, zbudowałeś prawie wszystko! Oto 3 klasyki do powtórki:',
      rouletteLaunch: 'Kręcę Kołem Instrukcji! Trzymaj się mocno! 🎡',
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
      helloReply: 'Hej! 👋 Zawsze chętnie pomogę wybrać ciekawy model lub podpowiem trik z robotyki!',
      openModelBtn: 'Otwórz',
      tips: [
        'Duże koło zębate napędza małe → większa PRĘDKOŚĆ. Małe napędza duże → większa SIŁA!',
        'Jeśli gumka na kole pasowym ślizga się, odsuń koło pasowe o jeden otwór.',
        'Zawsze łącz belki w co najmniej DWÓCH punktach, żeby robot był stabilny.',
        'Czujnik ruchu wykrywa przeszkody do ok. 15 cm — nie kieruj go prosto w blat stołu.',
        'Czujnik przechyłu rozpoznaje 4 kierunki i potrząsanie — świetny na joystick!'
      ],
      quizzes: [
        {
          q: 'Duże koło zębate napędza małe. Co stanie się z prędkością małego?',
          options: ['Przyspieszy 🚀', 'Zwolni 🐢', 'Bez zmian'],
          correct: 0
        },
        {
          q: 'Który czujnik WeDo 2.0 wykrywa przeszkodę przed robotem?',
          options: ['Czujnik przechyłu', 'Czujnik ruchu 👀', 'Silnik'],
          correct: 1
        },
        {
          q: 'Jak SmartHub WeDo 2.0 łączy się z tabletem?',
          options: ['Kablem USB', 'Przez Bluetooth 📡', 'Przez Wi-Fi'],
          correct: 1
        }
      ]
    },
    ko: {
      welcome: '안녕, 마스터 빌더! 나는 웨이디야 🤖 아래 버튼을 누르거나 만들고 싶은 모델(예: «공룡», «로봇», «자동차»)을 입력해 봐!',
      recommendIntro: '아직 조립하지 않은 멋진 모델 3가지를 골라왔어! 카드를 눌러봐:',
      recommendAllBuilt: '와, 거의 다 조립했구나! 다시 만들어도 재밌는 모델 3가지야:',
      rouletteLaunch: '모델 룰렛을 돌릴게! 기대해! 🎡',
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
      helloReply: '안녕! 👋 언제든 멋진 모델 추천이나 조립 꿀팁을 물어봐!',
      openModelBtn: '열기',
      tips: [
        '큰 기어가 작은 기어를 돌리면 속도가 빨라지고, 작은 기어가 큰 기어를 돌리면 힘이 세져요!',
        '고무줄 벨트가 미끄러지면 풀리를 한 칸 더 멀리 배치해 보세요.',
        '빔은 최소 두 군데 이상 고정해야 로봇이 흔들리지 않고 튼튼해요.',
        '모션 센서는 약 15cm 앞의 물체를 감지해요 — 바닥을 바로 향하지 않게 달아주세요.',
        '틸트 센서는 4방향 기울기와 흔들림을 인식해서 멋진 조이스틱을 만들 수 있어요!'
      ],
      quizzes: [
        {
          q: '큰 기어가 작은 기어를 돌리면 작은 기어의 속도는 어떻게 될까요?',
          options: ['더 빨라진다 🚀', '더 느려진다 🐢', '변하지 않는다'],
          correct: 0
        },
        {
          q: '로봇 앞의 장애물을 감지하는 WeDo 2.0 센서는?',
          options: ['틸트 센서', '모션 센서 👀', '모터'],
          correct: 1
        },
        {
          q: 'WeDo 2.0 스마트 허브는 태블릿과 어떻게 연결될까요?',
          options: ['USB 케이블', '블루투스(Bluetooth) 📡', 'HDMI'],
          correct: 1
        }
      ]
    }
  };

  let deps = null;
  let isOpen = false;
  let tipIndex = 0;
  let quizIndex = 0;
  let hasGreeted = false;

  const $ = (id) => document.getElementById(id);

  function getLang() {
    return (typeof LegoStore !== 'undefined' && LegoStore.getLang()) || 'uk';
  }

  function bt(key) {
    const lang = getLang();
    return (BOT_I18N[lang] && BOT_I18N[lang][key]) || BOT_I18N.uk[key] || key;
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

  function appendMessage(role, text, extraEl) {
    const box = $('wedyChatMessages');
    if (!box) return;
    const msg = document.createElement('div');
    msg.className = 'wedy-msg wedy-msg--' + role;

    if (text) {
      const p = document.createElement('div');
      p.className = 'wedy-msg-text';
      p.textContent = text;
      msg.appendChild(p);
    }
    if (extraEl) {
      msg.appendChild(extraEl);
    }
    box.appendChild(msg);
    scrollMessages();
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

  function actionRecommend() {
    if (typeof LEGO_DATA === 'undefined') return;
    const online = LEGO_DATA.filter((item) => /^https?:\/\//i.test(item.p || ''));
    const unbuilt = online.filter((item) => !LegoStore.isBuilt(item.p));
    const pool = unbuilt.length >= 3 ? unbuilt : online;
    const picked = [...pool].sort(() => 0.5 - Math.random()).slice(0, 3);
    setPose('builder');
    const intro = unbuilt.length >= 3 ? bt('recommendIntro') : bt('recommendAllBuilt');
    appendMessage('bot', intro, buildModelCards(picked));
  }

  function actionRoulette() {
    setPose('roulette');
    appendMessage('bot', bt('rouletteLaunch'));
    setTimeout(() => {
      close();
      if (deps && deps.startRoulette) deps.startRoulette(null);
    }, 450);
  }

  function actionTip() {
    const tips = bt('tips');
    const tip = tips[tipIndex % tips.length];
    tipIndex += 1;
    setPose('builder');
    appendMessage('bot', bt('tipTitle') + '\n' + tip);
  }

  function actionProgress() {
    const built = LegoStore.getBuiltItems().length;
    const total = typeof LEGO_DATA !== 'undefined' ? LEGO_DATA.length : 597;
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

    setPose(built > 0 ? 'celebrate' : 'builder');
    appendMessage('bot', msg);
  }

  function actionQuiz() {
    const quizzes = bt('quizzes');
    const item = quizzes[quizIndex % quizzes.length];
    quizIndex += 1;
    setPose('thinking');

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
          setPose('celebrate');
          if (deps && deps.triggerConfetti) deps.triggerConfetti();
          appendMessage('bot', bt('quizRight'), nextBtn);
        } else {
          setPose('thinking');
          appendMessage('bot', bt('quizWrong').replace('{answer}', item.options[item.correct]), nextBtn);
        }
      });
      wrap.appendChild(btn);
    });

    appendMessage('bot', bt('quizIntro') + '\n' + item.q, wrap);
  }

  function handleQuery(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;
    appendMessage('user', text);

    const low = text.toLowerCase();

    // Intent shortcuts
    if (/^(привіт|привет|хай|hi|hello|hey|cześć|hej|안녕)/i.test(low)) {
      setPose('wave');
      appendMessage('bot', bt('helloReply'));
      return;
    }
    if (/(рулетк|колес|випадк|случайн|random|wheel|losuj|룰렛|랜덤)/i.test(low)) {
      actionRoulette();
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

    // Search models across all languages & categories
    if (typeof LEGO_DATA !== 'undefined') {
      const matches = LEGO_DATA.filter((item) => {
        const tLocal = deps.getLocalized(item.t).toLowerCase();
        const tAll = item.t ? Object.values(item.t).join(' ').toLowerCase() : '';
        const cats = (item.ac || []).map((c) => deps.getLocalizedCat(c).toLowerCase()).join(' ');
        const rawCats = (item.ac || []).join(' ').toLowerCase();
        return tLocal.includes(low) || tAll.includes(low) || cats.includes(low) || rawCats.includes(low);
      });

      if (matches.length > 0) {
        setPose('celebrate');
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
        appendMessage('bot', bt('searchFound').replace('{q}', text), container);
        return;
      }
    }

    setPose('thinking');
    const spinBtn = document.createElement('button');
    spinBtn.type = 'button';
    spinBtn.className = 'wedy-inline-cta';
    spinBtn.textContent = deps.t('btn_random');
    spinBtn.addEventListener('click', actionRoulette);
    appendMessage('bot', bt('searchEmpty').replace('{q}', text), spinBtn);
  }

  function open() {
    const panel = $('wedyChatPanel');
    const fab = $('wedyChatFab');
    if (!panel) return;
    isOpen = true;
    panel.classList.add('active');
    panel.setAttribute('aria-hidden', 'false');
    if (fab) fab.setAttribute('aria-expanded', 'true');

    if (!hasGreeted) {
      hasGreeted = true;
      setPose('wave');
      appendMessage('bot', bt('welcome'));
    }

    const input = $('wedyChatInput');
    if (input) setTimeout(() => input.focus(), 120);
  }

  function close() {
    const panel = $('wedyChatPanel');
    const fab = $('wedyChatFab');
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
    }
  }

  function init(options) {
    deps = options;
    const fab = $('wedyChatFab');
    const closeBtn = $('wedyChatClose');
    const form = $('wedyChatForm');
    const input = $('wedyChatInput');

    if (fab) fab.addEventListener('click', toggle);
    if (closeBtn) closeBtn.addEventListener('click', close);

    document.querySelectorAll('.wedy-quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const act = chip.dataset.action;
        if (act === 'recommend') actionRecommend();
        else if (act === 'roulette') actionRoulette();
        else if (act === 'tip') actionTip();
        else if (act === 'progress') actionProgress();
        else if (act === 'quiz') actionQuiz();
      });
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        handleQuery(val);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        close();
        if (fab) fab.focus();
      }
    });
  }

  window.WeDyBot = { init, open, close, toggle, refreshLang, POSES };
})();
