/* === ИНТЕРАКТИВ НА ДОМИКЕ: ДЕД МОРОЗ И ПРОПАВШИЙ МЕШОК === */
(function () {
  if (document.getElementById('sq-root')) return;

  if (!document.getElementById('sq-fonts')) {
    const f = document.createElement('link');
    f.id = 'sq-fonts';
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Cormorant+Garamond:wght@600;700&display=swap';
    document.head.appendChild(f);
  }

  const css = document.createElement('style');
  css.textContent = `
    .sq-overlay{position:fixed;inset:0;z-index:9990;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(5,10,24,.9);backdrop-filter:blur(6px);font-family:'Nunito',system-ui,sans-serif;color:#fdf6e7}
    .sq-overlay.open{display:flex;animation:sqFade .35s ease}
    @keyframes sqFade{from{opacity:0}to{opacity:1}}
    .sq-card{position:relative;width:min(94vw,440px);max-height:90dvh;overflow-y:auto;border-radius:24px;padding:18px 16px;background:linear-gradient(165deg,#121c3c 0%,#0b1228 100%);border:2px solid rgba(246,206,125,.72);box-shadow:0 24px 60px rgba(0,0,0,.85);text-align:center}
    .sq-close{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(246,206,125,.45);background:rgba(10,16,36,.85);color:#fde4a8;cursor:pointer}
    .sq-portrait{width:100%;aspect-ratio:4/3;border-radius:16px;overflow:hidden;border:2px solid rgba(246,206,125,.7);margin-bottom:12px;background:#132046;position:relative}
    .sq-portrait img{width:100%;height:100%;object-fit:cover;display:block}
    .sq-tag{position:absolute;left:10px;bottom:10px;padding:4px 11px;border-radius:999px;background:#881337;border:1.5px solid #f6ce7d;color:#fff6dc;font-size:.75rem;font-weight:800}
    .sq-dialog{padding:13px 14px;border-radius:15px;background:rgba(15,24,52,.94);border:1.4px solid rgba(246,206,125,.42);text-align:left;font-family:'Cormorant Garamond',Georgia,serif;font-size:1.15rem;line-height:1.42;color:#fff5e4;margin-bottom:12px}
    .sq-btn{width:100%;padding:12px 15px;border-radius:14px;border:1.5px solid rgba(246,206,125,.52);background:linear-gradient(135deg,#213264,#142044);color:#fff6e5;font-family:inherit;font-size:.9rem;font-weight:800;cursor:pointer;margin-top:8px;text-align:left}
    .sq-btn.danger{border-color:rgba(251,113,133,.65);background:linear-gradient(135deg,#6e1634,#440f24)}
    .sq-btn.gold{text-align:center;border-radius:999px;border:2px solid #fff3cf;background:linear-gradient(135deg,#fff0b8,#f4c156,#d6881c);color:#3f1a04;font-weight:900}
    .sq-hidden{display:none!important}

    /* Спрятанный мешок прямо на странице домика */
    #sq-sack-pin{position:fixed;right:18px;bottom:22px;z-index:9950;display:none;flex-direction:column;align-items:center;gap:4px;cursor:pointer;animation:sqBob 2.2s ease-in-out infinite}
    #sq-sack-pin.show{display:flex}
    @keyframes sqBob{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.05)}}
    .sq-sack-glow{width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(255,214,120,.38) 0%,rgba(190,18,60,.25) 60%,transparent 75%);filter:drop-shadow(0 8px 18px rgba(0,0,0,.65))}
    .sq-sack-lbl{padding:3px 9px;border-radius:999px;background:rgba(12,18,40,.92);border:1px solid #f6ce7d;color:#fde4a8;font-size:.7rem;font-weight:800;white-space:nowrap}

    /* Кнопка-конвертик в углу после прохождения */
    #sq-mini-mail{position:fixed;left:14px;bottom:16px;z-index:9940;display:none;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;border:1.5px solid #f6ce7d;background:rgba(14,22,48,.92);color:#fde4a8;font-family:'Nunito',sans-serif;font-size:.76rem;font-weight:800;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.55)}
    #sq-mini-mail.show{display:inline-flex}

    /* Конверт с сургучом */
    .sq-env{position:relative;margin:10px auto 14px;width:min(100%,330px);height:210px;border-radius:14px;background:linear-gradient(155deg,#f8edd8,#e2c596);border:2px solid #c99e5b;box-shadow:0 18px 40px rgba(0,0,0,.6);perspective:900px}
    .sq-flap{position:absolute;top:0;left:0;width:100%;height:55%;transform-origin:top center;transition:transform .8s cubic-bezier(.34,1.25,.64,1);z-index:4}
    .sq-flap::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#f3e2c2,#dfc08c);clip-path:polygon(0 0,100% 0,50% 100%)}
    .sq-env.opened .sq-flap{transform:rotateX(175deg);z-index:1}
    .sq-seal{position:absolute;top:50%;left:50%;transform:translate(-50%,-45%);z-index:6;width:62px;height:62px;border-radius:50%;border:2px solid #f0a3a3;background:radial-gradient(circle at 32% 28%,#e11d48,#881337 65%,#4c0519);color:#fde4a8;font-size:1.5rem;cursor:pointer;box-shadow:0 6px 18px rgba(80,5,24,.65);transition:transform .25s,opacity .3s}
    .sq-env.opened .sq-seal{opacity:0;transform:translate(-50%,-45%) scale(1.4);pointer-events:none}
    .sq-addr{position:absolute;left:16px;right:16px;bottom:14px;text-align:left;z-index:3}
    .sq-addr-row{display:flex;gap:6px;align-items:baseline;border-bottom:1px dotted rgba(116,76,30,.45);padding-bottom:2px;margin-bottom:6px}
    .sq-addr-row span{font-size:.68rem;font-weight:800;text-transform:uppercase;color:#7c5223}
    .sq-addr-row b{font-family:'Caveat',cursive;font-size:1.35rem;color:#2b1d12}

    /* Тетрадный лист */
    .sq-paper{position:relative;margin:8px 0 12px;padding:24px 16px 24px 40px;border-radius:6px 12px 12px 6px;background-color:#fbf7ec;background-image:linear-gradient(90deg,transparent 29px,rgba(220,82,92,.42) 29px,rgba(220,82,92,.42) 30.5px,transparent 30.5px),repeating-linear-gradient(to bottom,transparent 0,transparent 30px,rgba(120,152,205,.3) 30px,rgba(120,152,205,.3) 31px);text-align:left;color:#1b2a4a;box-shadow:0 16px 38px rgba(0,0,0,.6);transform:rotate(-.6deg)}
    .sq-line{font-family:'Caveat',cursive;font-size:1.65rem;line-height:31px;font-weight:700;margin:0 0 4px}
    .sq-sign{font-family:'Caveat',cursive;font-size:1.38rem;font-weight:700;color:#7c2d3b;text-align:right;margin-top:10px}
    .sq-stamp{position:absolute;right:12px;bottom:10px;padding:5px 9px;border:2px solid #b47814;border-radius:7px;background:rgba(254,243,199,.82);color:#92400e;font-size:.58rem;font-weight:900;transform:rotate(-11deg)}
  `;
  document.head.appendChild(css);

  const root = document.createElement('div');
  root.id = 'sq-root';
  root.innerHTML = `
    <div id="sq-sack-pin" title="Нашла мешок!">
      <div class="sq-sack-glow">
        <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
          <g transform="translate(50,10) rotate(12)"><rect width="46" height="30" rx="4" fill="#fff7e2" stroke="#c79545" stroke-width="2"/><path d="M2 3 L23 18 L44 3" stroke="#c79545" stroke-width="2"/><circle cx="23" cy="17" r="4.5" fill="#be123c"/></g>
          <path d="M36 40 C44 30, 76 30, 84 40 L76 52 L44 52 Z" fill="#9f1239" stroke="#f6ce7d" stroke-width="2"/>
          <path d="M42 50 C18 62, 14 92, 26 106 C38 118, 82 118, 94 106 C106 92, 102 62, 78 50 Z" fill="#881337" stroke="#f6ce7d" stroke-width="2.5"/>
          <rect x="40" y="46" width="40" height="7" rx="3.5" fill="#f5c35b"/>
          <text x="50" y="90" fill="#fde68a" font-size="20">✦</text>
        </svg>
      </div>
      <span class="sq-sack-lbl">🎅 Чей-то мешок!</span>
    </div>

    <button id="sq-mini-mail" type="button">✉️ Письмо Лёши</button>

    <div class="sq-overlay" id="sq-modal">
      <div class="sq-card">
        <button class="sq-close" id="sq-x" type="button">✕</button>

        <!-- 1. Входной диалог -->
        <div id="sq-step-1">
          <div class="sq-portrait"><img src="day8-ded.jpg" alt="Дед Мороз" onerror="this.style.display='none'"/><span class="sq-tag">🎅 Дед Мороз</span></div>
          <div class="sq-dialog">«Ой, привет, Вероничка! У меня беда — прямо возле твоего домика из саней выпал мешок с письмами детей. Если найдёшь его — пожалуйста, сразу отдай мне, но <b>ни в коем случае не читай</b>!»</div>
          <button class="sq-btn gold" id="sq-accept" type="button">Хорошо, Дедушка Мороз! Сейчас поищу ❄️</button>
        </div>

        <!-- 2. Выбор при находке мешка -->
        <div id="sq-step-2" class="sq-hidden">
          <div class="sq-portrait"><img src="day8-ded.jpg" alt="Дед Мороз" onerror="this.style.display='none'"/><span class="sq-tag">🎒 Мешок найден!</span></div>
          <div class="sq-dialog" id="sq-choice-text">Ты нашла мешок в сугробе! Но прямо сверху из него выпал один конверт: <b>«От кого: от Лёши · Кому: Дедушке Морозу»</b>. Что сделаешь?</div>
          <div id="sq-choice-btns">
            <button class="sq-btn" id="sq-give" type="button">🎅 Честно отдать мешок Дедушке Морозу и не читать</button>
            <button class="sq-btn danger" id="sq-peek" type="button">👀 Всё-таки открыть и тихонько прочитать</button>
          </div>
          <button class="sq-btn gold sq-hidden" id="sq-open-wink" type="button">Открыть конверт ✨</button>
        </div>

        <!-- 3. 3D-конверт -->
        <div id="sq-step-3" class="sq-hidden">
          <div style="font-size:.82rem;color:#fde4a8;font-weight:800;margin-bottom:6px" id="sq-whisper">🤫 Тссс… Дедушка Мороз отвернулся</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:1.55rem;font-weight:700;margin-bottom:4px">Письмо на Северный полюс</div>
          <div style="font-size:.84rem;color:#cbd5f0;margin-bottom:10px">Нажми на красную сургучную печать</div>
          <div class="sq-env" id="sq-env">
            <div class="sq-flap"></div>
            <button class="sq-seal" id="sq-seal" type="button">✦</button>
            <div class="sq-addr">
              <div class="sq-addr-row"><span>От кого:</span><b>от Лёши</b></div>
              <div class="sq-addr-row" style="margin:0"><span>Кому:</span><b>Дедушке Морозу</b></div>
            </div>
          </div>
        </div>

        <!-- 4. Тетрадный лист -->
        <div id="sq-step-4" class="sq-hidden">
          <div class="sq-paper">
            <p class="sq-line">Дорогой Дедушка Мороз!</p>
            <p class="sq-line">Мне ничего в жизни не нужно,</p>
            <p class="sq-line">но пусть она будет всегда рядом со мной…</p>
            <div class="sq-sign">— Лёша ❤️</div>
            <div class="sq-stamp">★ ПРИНЯТО ★<br>К ИСПОЛНЕНИЮ</div>
          </div>
          <div class="sq-dialog" style="font-size:1.05rem;margin-bottom:10px">🎅 «Только сделай вид, что ничего не видела… а то Лёша покраснеет ✨»</div>
          <button class="sq-btn gold" id="sq-done" type="button">Спрятать письмо и вернуться к домику 🎄</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const modal = document.getElementById('sq-modal');
  const sackPin = document.getElementById('sq-sack-pin');
  const miniMail = document.getElementById('sq-mini-mail');
  const steps = [1, 2, 3, 4].map(n => document.getElementById('sq-step-' + n));
  const env = document.getElementById('sq-env');

  function showStep(n) {
    steps.forEach((el, i) => el.classList.toggle('sq-hidden', i + 1 !== n));
    modal.classList.add('open');
  }
  function closeModal() { modal.classList.remove('open'); }

  document.getElementById('sq-x').onclick = closeModal;

  document.getElementById('sq-accept').onclick = () => {
    closeModal();
    sackPin.classList.add('show');
  };

  sackPin.onclick = () => {
    document.getElementById('sq-choice-text').innerHTML = 'Ты нашла мешок в сугробе! Но прямо сверху из него выпал один конверт: <b>«От кого: от Лёши · Кому: Дедушке Морозу»</b>. Что сделаешь?';
    document.getElementById('sq-choice-btns').classList.remove('sq-hidden');
    document.getElementById('sq-open-wink').classList.add('sq-hidden');
    showStep(2);
  };

  document.getElementById('sq-give').onclick = () => {
    document.getElementById('sq-choice-text').innerHTML = '«Эх, добрая ты душа, Вероничка… Но открою секрет: мешок я нарочно обронил у твоего домика, чтобы это письмо попало именно к тебе. Открой его — я Лёше ничего не скажу 😉✨»';
    document.getElementById('sq-choice-btns').classList.add('sq-hidden');
    document.getElementById('sq-open-wink').classList.remove('sq-hidden');
  };

  document.getElementById('sq-open-wink').onclick = () => {
    document.getElementById('sq-whisper').textContent = '🎅 С личного разрешения Деда Мороза';
    env.classList.remove('opened');
    showStep(3);
  };

  document.getElementById('sq-peek').onclick = () => {
    document.getElementById('sq-whisper').textContent = '🤫 Тссс… Дедушка Мороз как раз отвернулся';
    env.classList.remove('opened');
    showStep(3);
  };

  document.getElementById('sq-seal').onclick = () => {
    if (env.classList.contains('opened')) return;
    if (navigator.vibrate) navigator.vibrate(40);
    env.classList.add('opened');
    setTimeout(() => showStep(4), 900);
  };

  document.getElementById('sq-done').onclick = () => {
    localStorage.setItem('sq_done_v1', '1');
    sackPin.classList.remove('show');
    miniMail.classList.add('show');
    closeModal();
  };

  miniMail.onclick = () => showStep(4);

  // Автозапуск при открытии домика (1 раз, потом доступно по кнопке в углу)
  if (localStorage.getItem('sq_done_v1')) {
    miniMail.classList.add('show');
  } else {
    setTimeout(() => showStep(1), 1600);
  }
})();
