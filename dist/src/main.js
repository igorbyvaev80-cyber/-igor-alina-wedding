const A = './assets/';

/* ─── Navigation items ───────────────────────────────────────── */
const navItems = [
  ['history',    'История любви'],
  ['invitation', 'Приглашение'],
  ['wishes',     'Пожелания'],
  ['dresscode',  'Дресс-код'],
  ['survey',     'Опрос'],
  ['schedule',   'Расписание'],
  ['location',   'Локация'],
  ['finish',     'До встречи'],
];

/* ─── App shell ──────────────────────────────────────────────── */
document.querySelector('#app').innerHTML = `
  <div class="app-loader" role="status" aria-live="polite">
    <div class="loader-card">
      <div class="loader-heart">♡</div>
      <div class="loader-title">Свадебное приглашение</div>
      <div class="loader-line"><span></span></div>
      <div class="loader-percent js-loader-percent">0%</div>
    </div>
  </div>

  <main class="phone-stage">
    <div class="top-actions">
      <button class="icon-action js-open-menu" type="button" aria-label="Меню"><span></span></button>
      <button class="icon-action js-open-player" type="button" aria-label="Музыка"><span></span></button>
    </div>

    <div class="page-rail" aria-hidden="true">
      ${['cover','history','invitation','wishes','dresscode','survey','schedule','location','finish']
        .map((id,i)=>`<button class="rail-dot${i===0?' is-active':''}" data-target="${id}" tabindex="-1"></button>`).join('')}
    </div>

    <div class="scroller" id="scroller">

      <!-- ① COVER -->
      <section id="cover" class="screen cover-screen">
        <div class="cover-bg" style="background-image:url('${A}hero-building.jpg')"></div>
        <div class="cover-shade"></div>
        <div class="cover-content reveal">
          <p class="cover-date">02 сентября 2026</p>
          <h1 class="cover-names">Игорь<br><span class="amp">&</span><br>Алина</h1>
          <p class="cover-tagline">Мы ждём Вас<br>на нашей свадьбе</p>
          <button class="glass-btn js-next-screen" type="button">Открыть приглашение</button>
        </div>
        <div class="scroll-hint js-next-screen-hint" aria-hidden="true"><span></span></div>
      </section>

      <!-- ② HISTORY -->
      <section id="history" class="screen history-screen">
        <div class="history-wrap reveal">
          <div class="tiny-heart">♡</div>
          <div class="polaroid-row">
            <figure class="polaroid tilt-l">
              <img src="${A}igor-child.jpg" alt="Игорь в детстве" />
              <figcaption>Игорь</figcaption>
            </figure>
            <div class="plus-sign">+</div>
            <figure class="polaroid tilt-r">
              <img src="${A}alina-child.jpg" alt="Алина в детстве" />
              <figcaption>Алина</figcaption>
            </figure>
          </div>
          <p class="formula">И + А = ♡</p>
          <h2 class="history-title">Мы выросли,<br>и теперь нам можно</h2>
          <p class="wedding-date-line">02 сентября 2026</p>
          <div class="countdown" aria-label="Обратный отсчёт">
            <div class="cd-cell"><strong class="cd-num" data-count="days">00</strong><span class="cd-label">дней</span></div>
            <div class="cd-cell"><strong class="cd-num" data-count="hours">00</strong><span class="cd-label">часов</span></div>
            <div class="cd-cell"><strong class="cd-num" data-count="minutes">00</strong><span class="cd-label">минут</span></div>
            <div class="cd-cell"><strong class="cd-num" data-count="seconds">00</strong><span class="cd-label">секунд</span></div>
          </div>
          <div class="tiny-heart">♡</div>
        </div>
      </section>

      <!-- ③ INVITATION -->
      <section id="invitation" class="screen paper-screen">
        <article class="paper-card reveal">
          <h2 class="script-h">Дорогой<br>Гость!</h2>
          <p>Мы рады сообщить Вам, что <b>02.09.2026</b> состоится самое главное торжество в нашей жизни — день нашей свадьбы!</p>
          <p>Приглашаем Вас разделить с нами радость этого незабываемого дня.</p>
          <div class="event-block">
            <b>02.09.2026 в 14:00</b><br>
            Состоится наша роспись по адресу:<br>
            г. Москва, ул. Каланчёвская, д. 21/40<br>
            в отеле «Hilton Moscow Leningradskaya»
          </div>
          <img class="hotel-img" src="${A}hotel-leningradskaya.jpg" alt="Hilton Moscow Leningradskaya" />
          <p class="italic-quote">Там, где посеяна<br>любовь, расцветёт радость</p>
        </article>
      </section>

      <!-- ④ WISHES -->
      <section id="wishes" class="screen paper-screen">
        <article class="paper-card reveal">
          <h2 class="script-h small">Там, где посеяна<br>любовь, расцветёт радость</h2>
          <div class="divider"></div>

          <h3 class="section-h">Пожелания по подаркам</h3>
          <p>Ваше присутствие в день нашей свадьбы — самый значимый подарок для нас!</p>
          <p>Если вы захотите порадовать нас букетами, мы будем признательны, если вместо многообразия цветов вы отдадите предпочтение белым кустовым розам без дополнительной упаковки. Они станут достойным украшением нашего вечера.</p>
          <p>Будем рады любой другой альтернативе (в денежном эквиваленте).</p>

          <h3 class="section-h">Примечание</h3>
          <p>После окончания официальной части (в 15:00) всех гостей будет ждать трансфер, чтобы с комфортом отправиться на праздничный ужин.</p>

          <h3 class="section-h">Подтверждение</h3>
          <p>Пожалуйста, подтвердите своё присутствие до <b>02.07.2026</b>.</p>
        </article>
      </section>

      <!-- ⑤ DRESSCODE -->
      <section id="dresscode" class="screen paper-screen">
        <article class="paper-card reveal">
          <h2 class="script-h">Ждём Вас на нашей<br>свадьбе!</h2>
          <p class="dress-sub">Men's &amp; Women's dress code</p>
          <img class="dress-img" src="${A}dresscode-people.jpg" alt="Примеры образов дресс-кода" />
          <div class="dress-palette" aria-label="Цветовая палитра">
            <span style="--c:#b6aba0"></span>
            <span style="--c:#bfd6ec"></span>
            <span style="--c:#9ca4ac"></span>
            <span style="--c:#58606b"></span>
            <span style="--c:#23262d"></span>
            <span style="--c:#050505"></span>
          </div>
          <p>Будем благодарны, если при выборе нарядов на наше торжество вы придержитесь следующей палитры.</p>
          <button class="confirm-btn js-go-survey" type="button">✓ Подтвердить</button>
        </article>
      </section>

      <!-- ⑥ SURVEY -->
      <section id="survey" class="screen survey-screen">
        <div class="survey-panel">
          <div class="survey-inner">
            <div class="survey-header">
              <div class="survey-heart">♡</div>
              <h2 class="survey-title">Анкета гостя</h2>
              <p class="survey-sub">Пожалуйста, ответьте на несколько вопросов — это поможет нам сделать праздник комфортным</p>
            </div>
            <form class="survey-form-real" id="guestSurveyForm" novalidate>
              <div class="sf-field">
                <label class="sf-label" for="guestName">Ваше имя</label>
                <input class="sf-input" type="text" id="guestName" name="name" placeholder="Например, Анна" autocomplete="name" />
              </div>
              <fieldset class="sf-fieldset">
                <legend class="sf-legend">Придёте на нашу свадьбу?</legend>
                <div class="sf-options">
                  <label class="sf-option"><input type="radio" name="attendance" value="Буду только на росписи"/><span class="sf-dot"></span><span class="sf-opt-text">Буду только на росписи</span></label>
                  <label class="sf-option"><input type="radio" name="attendance" value="Буду только на банкете"/><span class="sf-dot"></span><span class="sf-opt-text">Буду только на банкете</span></label>
                  <label class="sf-option"><input type="radio" name="attendance" value="Буду на росписи и на банкете"/><span class="sf-dot"></span><span class="sf-opt-text">Буду на росписи и на банкете</span></label>
                  <label class="sf-option"><input type="radio" name="attendance" value="Меня не будет"/><span class="sf-dot"></span><span class="sf-opt-text">Меня не будет</span></label>
                </div>
              </fieldset>
              <fieldset class="sf-fieldset">
                <legend class="sf-legend">Предпочтения по еде</legend>
                <div class="sf-options">
                  <label class="sf-option"><input type="radio" name="food" value="Нет особых"/><span class="sf-dot"></span><span class="sf-opt-text">Нет особых предпочтений</span></label>
                  <label class="sf-option"><input type="radio" name="food" value="Не ем мясо"/><span class="sf-dot"></span><span class="sf-opt-text">Не ем мясо</span></label>
                  <label class="sf-option"><input type="radio" name="food" value="Не ем рыбу"/><span class="sf-dot"></span><span class="sf-opt-text">Не ем рыбу</span></label>
                  <label class="sf-option"><input type="radio" name="food" value="Вегетарианец"/><span class="sf-dot"></span><span class="sf-opt-text">Вегетарианец</span></label>
                </div>
              </fieldset>
              <fieldset class="sf-fieldset">
                <legend class="sf-legend">Предпочтения по алкоголю</legend>
                <div class="sf-options sf-options-grid">
                  <label class="sf-option"><input type="radio" name="drink" value="Красное вино"/><span class="sf-dot"></span><span class="sf-opt-text">Красное вино</span></label>
                  <label class="sf-option"><input type="radio" name="drink" value="Белое вино"/><span class="sf-dot"></span><span class="sf-opt-text">Белое вино</span></label>
                  <label class="sf-option"><input type="radio" name="drink" value="Шампанское"/><span class="sf-dot"></span><span class="sf-opt-text">Шампанское</span></label>
                  <label class="sf-option"><input type="radio" name="drink" value="Виски/коньяк"/><span class="sf-dot"></span><span class="sf-opt-text">Виски/коньяк</span></label>
                  <label class="sf-option"><input type="radio" name="drink" value="Водка"/><span class="sf-dot"></span><span class="sf-opt-text">Водка</span></label>
                  <label class="sf-option"><input type="radio" name="drink" value="Джин"/><span class="sf-dot"></span><span class="sf-opt-text">Джин</span></label>
                  <label class="sf-option sf-option-full"><input type="radio" name="drink" value="Без алкоголя"/><span class="sf-dot"></span><span class="sf-opt-text">Не буду пить алкоголь</span></label>
                </div>
              </fieldset>
              <button class="sf-submit" type="submit">
                <span class="sf-submit-text">Отправить</span>
                <span class="sf-submit-icon">→</span>
              </button>
              <div class="sf-success" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </section>

      <!-- ⑦ SCHEDULE -->
      <section id="schedule" class="screen paper-screen">
        <article class="paper-card reveal">
          <h2 class="script-h">Свадебное<br>расписание</h2>
          <div class="divider"></div>
          <div class="timeline">
            <div class="tl-row">
              <time class="tl-time">14:00</time>
              <div class="tl-body">
                <h3>Торжественная регистрация брака</h3>
                <p>г. Москва, ул. Каланчёвская, д. 21/40<br>Зал отеля Hilton Moscow Leningradskaya.<br>Приглашаем всех разделить с нами этот торжественный момент.</p>
              </div>
            </div>
            <div class="tl-row">
              <time class="tl-time">16:00</time>
              <div class="tl-body">
                <h3>Праздничный банкет</h3>
                <p>Ресторан «Торжество»<br>Москва, Преображенская ул., д. 19, Матросшы<br>Здесь пройдёт наш праздничный банкет.</p>
              </div>
            </div>
            <div class="tl-row">
              <time class="tl-time">22:00</time>
              <div class="tl-body">
                <h3>Окончание праздничного дня</h3>
                <p>Даже такой день может когда-то подойти к концу.</p>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- ⑧ LOCATION -->
      <section id="location" class="screen paper-screen">
        <article class="paper-card reveal">
          <h2 class="script-h small">Локация</h2>
          <div class="loc-head">
            <div class="loc-title">Hilton Moscow Leningradskaya</div>
            <div class="loc-addr">ул. Каланчёвская, д. 21/40, Москва</div>
          </div>
          <div class="map-wrap">
            <img class="map-img" src="${A}map-local.jpg" alt="Карта" />
            <div class="map-pin" aria-hidden="true">📍</div>
          </div>
          <a class="route-btn" href="https://www.google.com/maps/search/?api=1&query=Hilton+Moscow+Leningradskaya" target="_blank" rel="noopener">
            Открыть маршрут →
          </a>
        </article>
      </section>

      <!-- ⑨ FINISH -->
      <section id="finish" class="screen finish-screen">
        <div class="finish-bg" style="background-image:url('${A}hero-building.jpg')"></div>
        <div class="finish-shade"></div>
        <div class="finish-content reveal">
          <p class="finish-label">02 сентября 2026</p>
          <h2 class="finish-title">До встречи!</h2>
          <div class="finish-heart">♡</div>
          <p class="finish-names">Игорь &amp; Алина</p>
        </div>
      </section>

    </div><!-- /scroller -->

    <button class="scroll-hint-btn js-next-screen" type="button" aria-label="Следующий экран"><span></span></button>

    <!-- Menu overlay -->
    <aside class="menu-overlay" aria-hidden="true">
      <div class="overlay-scrim"></div>
      <div class="overlay-image" style="background-image:url('${A}menu-overlay.webp')"></div>
      <button class="close-btn js-close-menu" type="button" aria-label="Закрыть"></button>
      <nav class="nav-list">
        ${navItems.map(([id,text])=>`<button type="button" data-target="${id}" aria-label="${text}"></button>`).join('')}
      </nav>
    </aside>

    <!-- Player overlay -->
    <aside class="player-overlay" aria-hidden="true">
      <div class="overlay-scrim"></div>
      <div class="overlay-image" style="background-image:url('${A}player-overlay.webp')"></div>
      <button class="close-btn js-close-player" type="button" aria-label="Закрыть"></button>
      <div class="player-controls">
        <div class="progress-wrap">
          <span class="time-pill js-current">0:00</span>
          <input class="progress js-progress" type="range" min="0" max="100" value="0" aria-label="Перемотка"/>
          <span class="time-pill js-duration">0:00</span>
        </div>
        <div class="player-btns">
          <button class="pbtn side js-rewind" type="button" aria-label="−10с"></button>
          <button class="pbtn main js-toggle-audio pulse" type="button" aria-label="Play"></button>
          <button class="pbtn side js-forward" type="button" aria-label="+10с"></button>
        </div>
      </div>
      <audio class="js-audio" src="${A}wedding-music.wav" preload="auto" loop></audio>
    </aside>

    <div class="toast js-toast" role="status" aria-live="polite"></div>
  </main>
`;

/* ─── DOM refs ───────────────────────────────────────────────── */
const loader        = document.querySelector('.app-loader');
const loaderPct     = document.querySelector('.js-loader-percent');
const loaderBar     = document.querySelector('.loader-line span');
const scroller      = document.querySelector('#scroller');
const screens       = [...document.querySelectorAll('.screen')];
const railDots      = [...document.querySelectorAll('.rail-dot')];
const menuOverlay   = document.querySelector('.menu-overlay');
const playerOverlay = document.querySelector('.player-overlay');
const audio         = document.querySelector('.js-audio');
const toggleAudio   = document.querySelector('.js-toggle-audio');
const progressEl    = document.querySelector('.js-progress');
const currentEl     = document.querySelector('.js-current');
const durationEl    = document.querySelector('.js-duration');
const toast         = document.querySelector('.js-toast');
let activeIndex = 0, toastTimer;

/* ─── Preload only photo images ──────────────────────────────── */
const preloadSrcs = [
  `${A}hero-building.jpg`,
  `${A}igor-child.jpg`,
  `${A}alina-child.jpg`,
  `${A}hotel-leningradskaya.jpg`,
  `${A}dresscode-people.jpg`,
  `${A}map-local.jpg`,
  `${A}menu-overlay.webp`,
  `${A}player-overlay.webp`,
];

function preloadImages(urls) {
  let loaded = 0;
  return Promise.all(urls.map(url => new Promise(resolve => {
    const img = new Image();
    img.onload = img.onerror = () => {
      loaded++;
      const pct = Math.round(loaded / urls.length * 100);
      if (loaderPct) loaderPct.textContent = `${pct}%`;
      if (loaderBar)  loaderBar.style.width = `${pct}%`;
      resolve();
    };
    img.src = url;
  })));
}

preloadImages(preloadSrcs).then(() => {
  document.documentElement.classList.add('is-ready');
  setTimeout(() => loader?.remove(), 560);
});

/* ─── Countdown (fixed!) ─────────────────────────────────────── */
function updateCountdown() {
  const target = new Date('2026-09-02T14:00:00+03:00').getTime();
  const now    = Date.now();
  const diff   = Math.max(0, target - now);
  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  const pad = n => String(n).padStart(2, '0');
  const map = { days, hours, minutes, seconds };
  Object.entries(map).forEach(([k, v]) => {
    const el = document.querySelector(`[data-count="${k}"]`);
    if (el) el.textContent = pad(v);
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ─── Intersection observer ──────────────────────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const i = screens.indexOf(entry.target);
    if (entry.isIntersecting && i !== -1) {
      activeIndex = i;
      screens.forEach((s, j) => s.classList.toggle('is-active', j === i));
      railDots.forEach((d, j) => d.classList.toggle('is-active', j === i));
      document.body.dataset.screen = entry.target.id;
    }
  });
}, { root: scroller, threshold: 0.5 });

screens.forEach(s => observer.observe(s));
requestAnimationFrame(() => screens[0]?.classList.add('is-active'));

/* ─── Overlay helpers ────────────────────────────────────────── */
function openOverlay(el) {
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.documentElement.classList.add('overlay-open');
}
function closeOverlay(el) {
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.menu-overlay.is-open, .player-overlay.is-open'))
    document.documentElement.classList.remove('overlay-open');
}
function scrollTo(id) {
  closeOverlay(menuOverlay);
  closeOverlay(playerOverlay);
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function nextScreen() {
  screens[Math.min(activeIndex + 1, screens.length - 1)]
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─── Event listeners ────────────────────────────────────────── */
document.querySelector('.js-open-menu').addEventListener('click', () => openOverlay(menuOverlay));
document.querySelector('.js-close-menu').addEventListener('click', () => closeOverlay(menuOverlay));
document.querySelector('.js-open-player').addEventListener('click', () => openOverlay(playerOverlay));
document.querySelector('.js-close-player').addEventListener('click', () => closeOverlay(playerOverlay));
document.querySelectorAll('.js-next-screen, .js-next-screen-hint').forEach(b => b.addEventListener('click', nextScreen));
document.querySelector('.js-go-survey')?.addEventListener('click', () => scrollTo('survey'));
document.querySelectorAll('[data-target]').forEach(b => b.addEventListener('click', () => scrollTo(b.dataset.target)));

/* ─── Audio player ───────────────────────────────────────────── */
function fmt(v) {
  if (!Number.isFinite(v)) return '0:00';
  return `${Math.floor(v/60)}:${Math.floor(v%60).toString().padStart(2,'0')}`;
}
function syncPlayer() {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressEl.value = String(pct);
  progressEl.style.setProperty('--progress', `${pct}%`);
  currentEl.textContent = fmt(audio.currentTime);
  durationEl.textContent = fmt(audio.duration);
}
async function togglePlay() {
  try {
    if (audio.paused) { await audio.play(); } else { audio.pause(); }
  } catch { openOverlay(playerOverlay); showToast('Нажмите play, чтобы включить музыку'); }
}
toggleAudio.addEventListener('click', togglePlay);
audio.addEventListener('timeupdate', syncPlayer);
audio.addEventListener('loadedmetadata', syncPlayer);
audio.addEventListener('play', () => { toggleAudio.classList.add('is-playing'); toggleAudio.classList.remove('pulse'); });
audio.addEventListener('pause', () => { toggleAudio.classList.remove('is-playing'); toggleAudio.classList.add('pulse'); });
progressEl.addEventListener('input', () => { if (audio.duration) audio.currentTime = (Number(progressEl.value)/100)*audio.duration; });
document.querySelector('.js-rewind').addEventListener('click', () => { audio.currentTime = Math.max(0, audio.currentTime-10); });
document.querySelector('.js-forward').addEventListener('click', () => { audio.currentTime = Math.min(audio.duration||0, audio.currentTime+10); });

/* ─── Survey form ────────────────────────────────────────────── */
const surveyForm    = document.getElementById('guestSurveyForm');
const surveySuccess = document.querySelector('.sf-success');

try {
  const saved = JSON.parse(localStorage.getItem('weddingSurveyV2') || 'null');
  if (saved) {
    if (saved.name) surveyForm.elements.name.value = saved.name;
    ['attendance','food','drink'].forEach(f => {
      if (saved[f]) {
        const inp = surveyForm.querySelector(`input[name="${f}"][value="${CSS.escape(saved[f])}"]`);
        if (inp) inp.checked = true;
      }
    });
    if (saved.submitted) showSurveySuccess();
  }
} catch(e) {}

surveyForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(surveyForm).entries());
  localStorage.setItem('weddingSurveyV2', JSON.stringify({ ...data, submitted: true }));

  const btn = surveyForm.querySelector('.sf-submit');
  btn.disabled = true;
  btn.querySelector('.sf-submit-text').textContent = 'Отправляем…';

  const FORMSPREE_ID = 'YOUR_FORM_ID'; // ← замените на ваш ID с formspree.io
  try {
    if (FORMSPREE_ID !== 'YOUR_FORM_ID') {
      await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          'Имя': data.name || '—',
          'Присутствие': data.attendance || '—',
          'Еда': data.food || '—',
          'Алкоголь': data.drink || '—',
          '_subject': `Ответ гостя: ${data.name || 'Аноним'}`,
        })
      });
    }
  } catch(err) { console.warn('Formspree:', err); }
  showSurveySuccess();
});

function showSurveySuccess() {
  surveyForm?.querySelector('.sf-submit')?.remove();
  if (surveySuccess) {
    surveySuccess.innerHTML = `<div class="sf-ok-icon">✓</div><p class="sf-ok-title">Спасибо!</p><p class="sf-ok-text">Ваши ответы сохранены. До встречи на свадьбе! ♡</p>`;
    surveySuccess.classList.add('is-visible');
  }
}

/* ─── Toast ──────────────────────────────────────────────────── */
function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

/* ─── Keyboard ───────────────────────────────────────────────── */
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeOverlay(menuOverlay); closeOverlay(playerOverlay); }
  if (e.key === 'ArrowDown') nextScreen();
  if (e.key === 'ArrowUp')   screens[Math.max(activeIndex-1,0)]?.scrollIntoView({ behavior:'smooth', block:'start' });
});
