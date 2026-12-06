/* ==========================================================================
   ДЕНЬ 7 · НОЖНИЦЫ ИЗМЕРЕНИЙ (0 КМ) · УЛ. МАЯКОВСКОГО, 60 → 2032
   Подключение: положите day7.js, day7-1.jpg, day7-2.jpg рядом с index-v20.html
   и добавьте перед </body> строчку: <script src="day7.js"></script>
   (Работает полностью без звука — идеально для встроенного браузера Telegram)
   ========================================================================== */
(function () {
  if (document.getElementById('day7-portal-modal')) return;

  /* ------------------------------------------------------------------------
     1. СТИЛИ МОДУЛЯ ДНЯ 7
     ------------------------------------------------------------------------ */
  const style = document.createElement('style');
  style.id = 'day7-portal-styles';
  style.textContent = `
    #day7-portal-modal {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 12px;
      background:
        radial-gradient(circle at 50% 14%, rgba(255, 77, 141, 0.24) 0%, transparent 52%),
        radial-gradient(circle at 50% 88%, rgba(56, 189, 248, 0.22) 0%, transparent 52%),
        rgba(7, 10, 28, 0.96);
      font-family: var(--font-sans, 'Nunito', -apple-system, sans-serif);
      color: #fff8f0;
      opacity: 0;
      transition: opacity 0.35s ease;
    }
    #day7-portal-modal.d7-open {
      display: flex;
      opacity: 1;
    }

    .d7-card {
      position: relative;
      width: min(95vw, 530px);
      max-height: 92dvh;
      overflow-y: auto;
      overflow-x: hidden;
      border-radius: 24px;
      padding: 18px 16px 22px;
      background: linear-gradient(168deg, #13163a 0%, #1d1646 52%, #0e112b 100%);
      border: 2.5px solid #ffd166;
      box-shadow:
        0 0 0 4px rgba(255, 77, 141, 0.28),
        0 24px 60px rgba(0, 0, 0, 0.85),
        inset 0 0 34px rgba(255, 209, 102, 0.08);
      text-align: center;
      overscroll-behavior: contain;
    }

    .d7-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 14px;
    }
    .d7-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(255, 77, 141, 0.2);
      border: 1.4px solid rgba(255, 133, 179, 0.65);
      color: #ffd6e7;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .d7-close-btn {
      appearance: none;
      cursor: pointer;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 209, 102, 0.55);
      background: rgba(13, 16, 44, 0.9);
      color: #fff4d2;
      font-size: 0.95rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.15s ease;
      touch-action: manipulation;
    }
    .d7-close-btn:active { transform: scale(0.9); }

    .d7-step { display: none; animation: d7FadeIn 0.42s ease forwards; }
    .d7-step.d7-active { display: block; }
    @keyframes d7FadeIn {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .d7-title {
      font-family: var(--font-display, Georgia, serif);
      font-size: clamp(1.42rem, 5vw, 1.88rem);
      font-weight: 700;
      color: #fff6dc;
      line-height: 1.18;
      margin-bottom: 8px;
      text-shadow: 0 2px 12px rgba(255, 77, 141, 0.35);
    }
    .d7-sub {
      font-size: 0.9rem;
      line-height: 1.48;
      color: #dad5f5;
      margin-bottom: 14px;
    }

    /* Вспышка портала при разрезе */
    .d7-rift-flash {
      position: fixed;
      inset: 0;
      z-index: 10001;
      pointer-events: none;
      opacity: 0;
      background:
        radial-gradient(circle at 50% 50%, #fffbe6 0%, #ff5d9e 42%, #7c3aed 78%, transparent 100%);
      transition: opacity 0.36s ease;
    }
    .d7-rift-flash.d7-boom { opacity: 0.92; }

    /* Экран 0: Ножницы измерений + зона разреза пальцем */
    .d7-scissors-emblem {
      width: 92px;
      height: 92px;
      margin: 4px auto 12px;
      border-radius: 50%;
      background:
        radial-gradient(circle, rgba(255, 209, 102, 0.32) 0%, rgba(255, 77, 141, 0.16) 65%, transparent 100%);
      border: 2.2px solid #ffd166;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 28px rgba(255, 209, 102, 0.4);
      animation: d7Float 2.8s ease-in-out infinite;
    }
    @keyframes d7Float {
      0%, 100% { transform: translateY(0px) rotate(-3deg); }
      50% { transform: translateY(-5px) rotate(3deg); }
    }
    .d7-scissors-icon { font-size: 2.2rem; line-height: 1; }
    .d7-scissors-engraving {
      margin-top: 3px;
      font-size: 0.64rem;
      font-weight: 900;
      letter-spacing: 0.12em;
      color: #ffd166;
      background: rgba(16, 14, 42, 0.8);
      padding: 1px 6px;
      border-radius: 999px;
      border: 1px solid rgba(255, 209, 102, 0.5);
    }

    /* Интерактивная зона разреза ножницами */
    .d7-slash-zone {
      position: relative;
      width: 100%;
      height: 170px;
      border-radius: 18px;
      overflow: hidden;
      background:
        radial-gradient(circle at 20% 30%, rgba(255, 209, 102, 0.12) 0%, transparent 40%),
        radial-gradient(circle at 80% 70%, rgba(255, 77, 141, 0.16) 0%, transparent 45%),
        linear-gradient(155deg, #0b0e26 0%, #19133d 100%);
      border: 2px dashed rgba(255, 209, 102, 0.62);
      box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.7);
      cursor: crosshair;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      margin-bottom: 10px;
    }
    .d7-slash-zone.d7-compact {
      height: 78px;
      border-radius: 16px;
      margin-top: 10px;
      margin-bottom: 4px;
    }
    .d7-slash-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .d7-slash-guide {
      position: absolute;
      inset: 0;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px;
    }
    .d7-slash-line-preview {
      width: 72%;
      height: 2px;
      background: repeating-linear-gradient(90deg, #ffd166 0 8px, transparent 8px 16px);
      box-shadow: 0 0 10px rgba(255, 209, 102, 0.8);
      position: relative;
    }
    .d7-slash-line-preview::after {
      content: '✂️';
      position: absolute;
      top: -12px;
      left: 0;
      font-size: 1.15rem;
      animation: d7ScissorsSlide 2.2s ease-in-out infinite;
    }
    @keyframes d7ScissorsSlide {
      0% { left: 0%; opacity: 0.4; }
      20% { opacity: 1; }
      85% { left: calc(100% - 20px); opacity: 1; }
      100% { left: calc(100% - 20px); opacity: 0; }
    }
    .d7-slash-label {
      font-size: 0.78rem;
      font-weight: 800;
      color: #ffe8a3;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
      letter-spacing: 0.02em;
    }
    .d7-slash-zone.d7-slashing {
      border-style: solid;
      border-color: #ff5d9e;
      box-shadow: 0 0 24px rgba(255, 93, 158, 0.45), inset 0 0 24px rgba(255, 209, 102, 0.2);
    }

    /* Общий контейнер кадра сцены */
    .d7-scene-frame {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      border-radius: 16px;
      overflow: hidden;
      border: 3px solid #100c24;
      box-shadow:
        0 0 0 2.5px #ffd166,
        0 12px 28px rgba(0, 0, 0, 0.6);
      margin-bottom: 12px;
      background: #0d122e;
      user-select: none;
      -webkit-user-select: none;
    }
    .d7-scene-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: filter 0.35s ease, transform 0.35s ease;
    }
    .d7-scene-badge {
      position: absolute;
      top: 9px;
      left: 9px;
      z-index: 6;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(14, 12, 34, 0.86);
      border: 1.4px solid #ffd166;
      color: #ffd166;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.03em;
      pointer-events: none;
    }
    .d7-scene-badge.d7-error {
      border-color: #fb7185;
      color: #fecdd3;
      background: rgba(127, 29, 29, 0.88);
    }

    /* Сцена 1: Интерактивная ледяная стена */
    .d7-ice-frame { cursor: pointer; touch-action: manipulation; }
    .d7-ice-frame.d7-shake { animation: d7Shake 0.32s ease; }
    @keyframes d7Shake {
      0%, 100% { transform: translate(0, 0); }
      20% { transform: translate(-6px, 2px) rotate(-1deg); }
      45% { transform: translate(6px, -2px) rotate(1deg); }
      70% { transform: translate(-4px, 1px); }
    }
    .d7-ice-cracks {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 4;
    }
    .d7-ice-tap-pill {
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 6;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(12, 18, 44, 0.9);
      border: 1.5px solid #7dd3fc;
      color: #e0f2fe;
      font-size: 0.76rem;
      font-weight: 800;
      white-space: nowrap;
      pointer-events: none;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
    }
    .d7-ice-shattered-overlay {
      position: absolute;
      inset: 0;
      z-index: 7;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: radial-gradient(circle, rgba(255, 77, 141, 0.36) 0%, rgba(14, 17, 46, 0.84) 100%);
      animation: d7FadeIn 0.35s ease forwards;
    }
    .d7-ice-shattered-overlay.d7-show { display: flex; }
    .d7-ice-shattered-text {
      padding: 12px 16px;
      border-radius: 16px;
      background: rgba(16, 15, 42, 0.92);
      border: 2px solid #ffd166;
      color: #fff6dc;
      font-size: 1rem;
      font-weight: 800;
      line-height: 1.35;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
    }

    .d7-shard-particle {
      position: absolute;
      z-index: 8;
      pointer-events: none;
      font-size: 1.1rem;
      animation: d7ShardFly 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes d7ShardFly {
      0% { opacity: 1; transform: translate(-50%, -50%) scale(0.7) rotate(0deg); }
      100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.25) rotate(180deg); }
    }

    /* Сцена 2: Горячие точки 2032 + Конструктор вселенной */
    .d7-hotspot {
      position: absolute;
      z-index: 6;
      width: 38px;
      height: 38px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 2.2px solid #fff8dc;
      background: radial-gradient(circle, #fff3b0 0%, #ff5d9e 68%, #9d174d 100%);
      color: #fffdf7;
      font-size: 1.05rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 0 0 0 rgba(255, 209, 102, 0.85), 0 4px 12px rgba(0, 0, 0, 0.5);
      animation: d7HotspotPulse 1.8s ease-in-out infinite;
      transition: transform 0.18s ease, background 0.25s ease;
      touch-action: manipulation;
    }
    @keyframes d7HotspotPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255, 209, 102, 0.8), 0 4px 12px rgba(0, 0, 0, 0.5); }
      55% { box-shadow: 0 0 0 12px rgba(255, 209, 102, 0), 0 4px 12px rgba(0, 0, 0, 0.5); }
    }
    .d7-hotspot:active { transform: translate(-50%, -50%) scale(0.9); }
    .d7-hotspot.d7-found {
      animation: none;
      background: linear-gradient(135deg, #22c55e 0%, #15803d 100%);
      border-color: #dcfce7;
      box-shadow: 0 0 14px rgba(34, 197, 94, 0.7);
    }

    .d7-memories-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 12px;
      text-align: left;
    }
    .d7-memory-item {
      padding: 8px 11px;
      border-radius: 12px;
      background: rgba(12, 15, 42, 0.72);
      border: 1.3px dashed rgba(255, 209, 102, 0.3);
      color: #8b86ad;
      font-size: 0.82rem;
      font-weight: 700;
      line-height: 1.36;
      transition: all 0.3s ease;
    }
    .d7-memory-item.d7-found {
      border-style: solid;
      border-color: #ffd166;
      background: linear-gradient(135deg, rgba(255, 209, 102, 0.16) 0%, rgba(255, 77, 141, 0.16) 100%);
      color: #fff6dc;
    }

    /* Конструктор «Допиши нашу вселенную» */
    .d7-builder-wrap {
      display: none;
      flex-direction: column;
      gap: 10px;
      padding: 13px 12px;
      border-radius: 16px;
      background: rgba(11, 13, 38, 0.82);
      border: 1.6px solid rgba(255, 209, 102, 0.52);
      margin-bottom: 10px;
      text-align: left;
      animation: d7FadeIn 0.42s ease forwards;
    }
    .d7-builder-wrap.d7-show { display: flex; }
    .d7-builder-heading {
      text-align: center;
      font-size: 0.86rem;
      font-weight: 800;
      color: #ffd166;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .d7-q-block {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .d7-q-label {
      font-size: 0.82rem;
      font-weight: 800;
      color: #f6e7ff;
    }
    .d7-q-opts {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .d7-opt-btn {
      appearance: none;
      cursor: pointer;
      width: 100%;
      padding: 9px 11px;
      border-radius: 11px;
      border: 1.4px solid rgba(255, 133, 179, 0.4);
      background: rgba(28, 22, 66, 0.9);
      color: #f3ecff;
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      text-align: left;
      line-height: 1.3;
      transition: all 0.16s ease;
      touch-action: manipulation;
    }
    .d7-opt-btn:hover { border-color: #ffd166; }
    .d7-opt-btn.d7-selected {
      border-color: #fff6d2;
      background: linear-gradient(135deg, #ff5d9e 0%, #c02664 100%);
      color: #ffffff;
      box-shadow: 0 4px 14px rgba(255, 93, 158, 0.36);
    }

    /* Сцена 3: Интерактивный Снежный шар */
    .d7-globe-stage {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 4px auto 12px;
      user-select: none;
      -webkit-user-select: none;
    }
    .d7-globe-dome {
      position: relative;
      width: min(72vw, 256px);
      height: min(72vw, 256px);
      border-radius: 50%;
      overflow: hidden;
      border: 3.5px solid rgba(255, 245, 214, 0.85);
      background: radial-gradient(circle at 50% 45%, #232a5c 0%, #0d1230 100%);
      box-shadow:
        0 0 34px rgba(125, 211, 252, 0.38),
        0 14px 32px rgba(0, 0, 0, 0.65),
        inset 0 0 26px rgba(255, 255, 255, 0.32);
      cursor: grab;
      touch-action: none;
    }
    .d7-globe-dome:active { cursor: grabbing; }
    .d7-globe-bg-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
    }
    .d7-globe-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      z-index: 3;
      pointer-events: none;
    }
    .d7-globe-gloss {
      position: absolute;
      inset: 0;
      z-index: 4;
      border-radius: 50%;
      background:
        radial-gradient(ellipse at 30% 22%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 28%, transparent 55%),
        radial-gradient(circle at 50% 50%, transparent 62%, rgba(125, 211, 252, 0.25) 100%);
      pointer-events: none;
    }
    .d7-globe-base {
      position: relative;
      margin-top: -16px;
      z-index: 5;
      width: min(56vw, 196px);
      padding: 8px 12px;
      border-radius: 12px 12px 18px 18px;
      background: linear-gradient(180deg, #8c4119 0%, #592309 60%, #3b1504 100%);
      border: 2px solid #ffd166;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6);
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      color: #ffe8a3;
      text-transform: uppercase;
    }
    .d7-bar-track {
      width: 100%;
      height: 11px;
      border-radius: 999px;
      background: rgba(8, 10, 28, 0.9);
      border: 1.5px solid rgba(255, 209, 102, 0.48);
      overflow: hidden;
      margin: 8px 0 6px;
    }
    .d7-bar-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, #38bdf8 0%, #ff5d9e 52%, #ffd166 100%);
      box-shadow: 0 0 12px rgba(255, 209, 102, 0.8);
      transition: width 0.08s linear;
    }
    .d7-status-note {
      font-size: 0.8rem;
      font-weight: 700;
      color: #ffe8a3;
      min-height: 1.4em;
    }

    /* Сцена 4: Телеграмма с пульсом (0 км) + Билет 2032 + Осколок 2/3 */
    .d7-pulse-wrap {
      padding: 14px 12px;
      border-radius: 18px;
      background:
        radial-gradient(circle at 50% 30%, rgba(255, 77, 141, 0.22) 0%, transparent 65%),
        rgba(11, 13, 38, 0.85);
      border: 1.8px solid rgba(255, 112, 166, 0.55);
      margin-bottom: 12px;
    }
    .d7-hug-btn {
      position: relative;
      appearance: none;
      cursor: pointer;
      width: 100%;
      padding: 16px 18px;
      border-radius: 999px;
      border: 2px solid #fff3c4;
      background: linear-gradient(135deg, #ff5d9e 0%, #e11d48 55%, #9f1239 100%);
      color: #ffffff;
      font-family: inherit;
      font-size: 0.92rem;
      font-weight: 800;
      box-shadow: 0 8px 26px rgba(225, 29, 72, 0.48);
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      transition: transform 0.14s ease, box-shadow 0.2s ease;
    }
    .d7-hug-btn.d7-holding {
      transform: scale(0.97);
      box-shadow: 0 0 34px rgba(255, 93, 158, 0.9), 0 0 0 6px rgba(255, 209, 102, 0.35);
    }
    .d7-hug-fill {
      position: absolute;
      inset: 0;
      width: 0%;
      background: linear-gradient(90deg, rgba(255, 232, 163, 0.32) 0%, rgba(255, 255, 255, 0.45) 100%);
      pointer-events: none;
    }
    .d7-hug-label {
      position: relative;
      z-index: 2;
    }
    .d7-distance-readout {
      margin-top: 8px;
      font-size: 0.8rem;
      font-weight: 800;
      color: #fbcfe8;
    }

    /* Печатное письмо-телеграмма */
    .d7-telegram-letter {
      display: none;
      padding: 15px 15px 14px;
      border-radius: 16px;
      background: rgba(255, 250, 240, 0.97);
      color: #3d1c0a;
      border: 2px solid #ffd166;
      font-family: var(--font-display, Georgia, serif);
      font-size: 1.1rem;
      font-weight: 600;
      line-height: 1.54;
      text-align: left;
      margin-bottom: 12px;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42);
      animation: d7FadeIn 0.4s ease forwards;
    }
    .d7-telegram-letter.d7-show { display: block; }
    .d7-telegram-head {
      font-family: var(--font-sans, sans-serif);
      font-size: 0.68rem;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #be123c;
      margin-bottom: 7px;
      display: flex;
      justify-content: space-between;
    }
    .d7-telegram-sign {
      margin-top: 8px;
      text-align: right;
      font-family: var(--font-script, cursive);
      font-size: 1.42rem;
      color: #be123c;
      opacity: 0;
      transition: opacity 0.5s ease;
    }
    .d7-telegram-sign.d7-show { opacity: 1; }

    /* Билет в 2032 год + Осколок 2/3 */
    .d7-finale-reveal {
      display: none;
      flex-direction: column;
      gap: 11px;
      animation: d7FadeIn 0.5s ease forwards;
    }
    .d7-finale-reveal.d7-show { display: flex; }

    .d7-ticket-2032 {
      padding: 13px 14px;
      border-radius: 16px;
      background: linear-gradient(145deg, #fef3c7 0%, #f5cb66 55%, #e5a934 100%);
      color: #451a03;
      border: 2px solid #fffbeb;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42), inset 0 0 0 2px rgba(146, 64, 14, 0.35);
      text-align: left;
    }
    .d7-ticket-kicker {
      font-size: 0.66rem;
      font-weight: 900;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #991b1b;
      margin-bottom: 4px;
      display: flex;
      justify-content: space-between;
    }
    .d7-ticket-title {
      font-family: var(--font-display, Georgia, serif);
      font-size: 1.24rem;
      font-weight: 700;
      margin-bottom: 6px;
      color: #3f1805;
    }
    .d7-ticket-row {
      font-size: 0.78rem;
      font-weight: 700;
      line-height: 1.38;
      margin-bottom: 3px;
    }

    .d7-portal-box {
      padding: 13px 14px;
      border-radius: 16px;
      background:
        radial-gradient(ellipse at 50% 0%, rgba(255, 77, 141, 0.28) 0%, transparent 65%),
        linear-gradient(160deg, #1b1138 0%, #2a144d 100%);
      border: 1.8px solid #ff70a6;
      text-align: center;
    }
    .d7-portal-kicker {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffd166;
      margin-bottom: 6px;
    }
    .d7-shards-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 8px 0;
    }
    .d7-shard {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35rem;
      border: 1.5px dashed rgba(255, 255, 255, 0.28);
      background: rgba(10, 10, 28, 0.65);
      opacity: 0.45;
    }
    .d7-shard.d7-unlocked {
      opacity: 1;
      border: 2px solid #ffd166;
      background: linear-gradient(135deg, #ff4d8d 0%, #9333ea 100%);
      box-shadow: 0 0 18px rgba(255, 77, 141, 0.75);
    }
    .d7-portal-note {
      font-size: 0.8rem;
      line-height: 1.4;
      color: #fce7f3;
      margin-top: 6px;
    }

    .d7-btn {
      appearance: none;
      cursor: pointer;
      width: 100%;
      padding: 12px 20px;
      border-radius: 999px;
      border: 2px solid #fff3c4;
      background: linear-gradient(135deg, #ff5d9e 0%, #e11d48 100%);
      color: #ffffff;
      font-family: inherit;
      font-size: 0.92rem;
      font-weight: 800;
      box-shadow: 0 6px 20px rgba(225, 29, 72, 0.4);
      transition: transform 0.15s ease;
      touch-action: manipulation;
    }
    .d7-btn:active { transform: scale(0.97); }
    .d7-btn.d7-gold {
      background: linear-gradient(135deg, #fff2be 0%, #ffd166 55%, #f59e0b 100%);
      color: #4a1c06;
      box-shadow: 0 6px 20px rgba(255, 209, 102, 0.38);
    }
    .d7-hidden { display: none !important; }
  `;
  document.head.appendChild(style);

  /* ------------------------------------------------------------------------
     2. РАЗМЕТКА МОДАЛЬНОГО ОКНА ДНЯ 7
     ------------------------------------------------------------------------ */
  const flashEl = document.createElement('div');
  flashEl.id = 'day7-rift-flash';
  flashEl.className = 'd7-rift-flash';
  flashEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(flashEl);

  const modal = document.createElement('div');
  modal.id = 'day7-portal-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'День 7 — Ножницы измерений');
  modal.innerHTML = `
    <div class="d7-card">
      <div class="d7-topbar">
        <span class="d7-pill" id="d7-stage-pill">✂️ 7 декабря · Ножницы измерений</span>
        <button type="button" class="d7-close-btn" id="d7-close-x" title="Закрыть">✕</button>
      </div>

      <!-- ШАГ 0: НОЖНИЦЫ ИЗМЕРЕНИЙ + ПЕРВЫЙ РАЗРЕЗ -->
      <div class="d7-step d7-active" id="d7-step-0">
        <div class="d7-scissors-emblem">
          <span class="d7-scissors-icon">✂️</span>
          <span class="d7-scissors-engraving">М-60</span>
        </div>
        <h2 class="d7-title">Ножницы измерений · 0 км</h2>
        <p class="d7-sub">
          Сегодня ты дома, а я в другом конце города. Но разве расстояние когда-нибудь мешало Звёздочке и Марко?<br>
          <b>Проведи пальцем по звёздному полю</b> — разрежь пространство!
        </p>
        <div class="d7-slash-zone" id="d7-slash-0">
          <canvas class="d7-slash-canvas"></canvas>
          <div class="d7-slash-guide">
            <div class="d7-slash-line-preview"></div>
            <span class="d7-slash-label">Проведи пальцем, чтобы открыть портал ✨</span>
          </div>
        </div>
      </div>

      <!-- ШАГ 1: ИЗМЕРЕНИЕ №1 (ЛЕДЯНАЯ СТЕНА) -->
      <div class="d7-step" id="d7-step-1">
        <div class="d7-scene-frame d7-ice-frame" id="d7-ice-frame">
          <img class="d7-scene-img" src="day7-1.jpg" alt="Вселенная с ледяной стеной" />
          <span class="d7-scene-badge d7-error" id="d7-ice-badge">⚠️ ОШИБКА РЕАЛЬНОСТИ</span>
          <svg class="d7-ice-cracks" id="d7-ice-cracks" viewBox="0 0 400 300" preserveAspectRatio="none"></svg>
          <div class="d7-ice-tap-pill" id="d7-ice-pill">❄️ Тапни по ледяной стене (0 / 3)</div>
          <div class="d7-ice-shattered-overlay" id="d7-ice-done">
            <div class="d7-ice-shattered-text">
              💥 Стена разлетелась!<br>
              Слава богу, такого не случилось! Режь дальше!
            </div>
          </div>
        </div>
        <p class="d7-sub" id="d7-ice-sub">
          Мы попали во вселенную, где мы так и не помирились и отгородились огромной ледяной стеной. Разбей её тремя тапами!
        </p>
        <div class="d7-slash-zone d7-compact d7-hidden" id="d7-slash-1">
          <canvas class="d7-slash-canvas"></canvas>
          <div class="d7-slash-guide">
            <div class="d7-slash-line-preview"></div>
            <span class="d7-slash-label">Проведи пальцем → Измерение №2 (2032) ✂️</span>
          </div>
        </div>
      </div>

      <!-- ШАГ 2: ИЗМЕРЕНИЕ №2 (НОВЫЙ ГОД 2032 + ТОЧКИ + КОНСТРУКТОР) -->
      <div class="d7-step" id="d7-step-2">
        <div class="d7-scene-frame" id="d7-2032-frame">
          <img class="d7-scene-img" src="day7-2.jpg" alt="Новый год 2032 — наш тёплый дом" />
          <span class="d7-scene-badge">🎄 Новый год 2032 · Наш дом</span>

          <!-- 3 интерактивные точки прямо поверх деталей на картинке -->
          <button type="button" class="d7-hotspot" data-mem="0" style="left: 59%; top: 63%;" title="Нажми">✨</button>
          <button type="button" class="d7-hotspot" data-mem="1" style="left: 48%; top: 88%;" title="Нажми">✨</button>
          <button type="button" class="d7-hotspot" data-mem="2" style="left: 35%; top: 67%;" title="Нажми">✨</button>
        </div>

        <p class="d7-sub" id="d7-2032-hint" style="margin-bottom: 8px;">
          Нажми на <b>3 светящиеся звёздочки</b> на картинке, чтобы заглянуть в наш 2032-й (<span id="d7-mem-count">0</span>/3)
        </p>

        <div class="d7-memories-list">
          <div class="d7-memory-item" id="d7-mem-0">🔒 Воспоминание №1 спрятано на картинке…</div>
          <div class="d7-memory-item" id="d7-mem-1">🔒 Воспоминание №2 спрятано на картинке…</div>
          <div class="d7-memory-item" id="d7-mem-2">🔒 Воспоминание №3 спрятано на картинке…</div>
        </div>

        <!-- Конструктор «Допиши нашу вселенную» -->
        <div class="d7-builder-wrap" id="d7-builder">
          <div class="d7-builder-heading">✍️ Допиши нашу вселенную (2032)</div>

          <div class="d7-q-block" data-q="pet">
            <div class="d7-q-label">1. Кто живёт с нами в квартире в 2032-м?</div>
            <div class="d7-q-opts">
              <button type="button" class="d7-opt-btn" data-val="собачка 🐶">🐶 Собачка</button>
              <button type="button" class="d7-opt-btn" data-val="сосиски 🌭">🌭 Сосиски</button>
              <button type="button" class="d7-opt-btn" data-val="никаких зверей — хватает тебя, собаки 😂">😂 Никаких зверей — хватает тебя, собаки</button>
            </div>
          </div>

          <div class="d7-q-block" data-q="rule">
            <div class="d7-q-label">2. Главный закон нашего дома:</div>
            <div class="d7-q-opts">
              <button type="button" class="d7-opt-btn" data-val="холодильник всегда забит, потому что Лёша вечно хочет есть">🍕 Холодильник всегда забит, потому что Лёша вечно хочет есть</button>
              <button type="button" class="d7-opt-btn" data-val="кто пукнул — тот открывает окно, но любя">🪟 Кто пукнул — тот открывает окно, но любя</button>
              <button type="button" class="d7-opt-btn" data-val="никто никогда не ложится спать в ссоре">❤️ Никто никогда не ложится спать в ссоре</button>
            </div>
          </div>

          <div class="d7-q-block" data-q="nye">
            <div class="d7-q-label">3. Что мы делаем 31 декабря 2032 года?</div>
            <div class="d7-q-opts">
              <button type="button" class="d7-opt-btn" data-val="едим салаты под «Звёздочку» и ржём">📺 Едим салаты под «Звёздочку» и ржём</button>
              <button type="button" class="d7-opt-btn" data-val="улетаем вдвоём к морю">✈️ Улетаем вдвоём куда-нибудь к морю</button>
              <button type="button" class="d7-opt-btn" data-val="идём фоткаться на Маяковского, 60">❄️ Идём фоткаться на Маяковского, 60</button>
            </div>
          </div>
        </div>

        <div class="d7-slash-zone d7-compact d7-hidden" id="d7-slash-2">
          <canvas class="d7-slash-canvas"></canvas>
          <div class="d7-slash-guide">
            <div class="d7-slash-line-preview"></div>
            <span class="d7-slash-label">Последний разрез → Снежный шар ✂️✨</span>
          </div>
        </div>
      </div>

      <!-- ШАГ 3: ИЗМЕРЕНИЕ №3 (ИНТЕРАКТИВНЫЙ СНЕЖНЫЙ ШАР) -->
      <div class="d7-step" id="d7-step-3">
        <h2 class="d7-title">Снежный шар · Прямо сейчас</h2>
        <p class="d7-sub" style="margin-bottom: 8px;">
          <b>Потри пальцем по стеклу</b> (или потряси телефон), чтобы поднять золотую метель и достать со дна Осколок №2!
        </p>

        <div class="d7-globe-stage">
          <div class="d7-globe-dome" id="d7-globe-dome">
            <img class="d7-globe-bg-img" src="day6-3.jpg" alt="Мы в снежном шаре" onerror="this.style.display='none'" />
            <canvas class="d7-globe-canvas" id="d7-globe-canvas"></canvas>
            <div class="d7-globe-gloss"></div>
          </div>
          <div class="d7-globe-base">М-60 · 2019 → 2032</div>
        </div>

        <div class="d7-bar-track">
          <div class="d7-bar-fill" id="d7-globe-fill"></div>
        </div>
        <div class="d7-status-note" id="d7-globe-status">Раскрути метель внутри шара: 0%</div>
      </div>

      <!-- ШАГ 4: ТЕЛЕГРАММА С ПУЛЬСОМ (0 КМ) + БИЛЕТ 2032 + ОСКОЛОК 2/3 -->
      <div class="d7-step" id="d7-step-4">
        <h2 class="d7-title">Сигнал сквозь портал</h2>

        <div class="d7-pulse-wrap" id="d7-pulse-wrap">
          <p class="d7-sub" style="margin-bottom: 10px;">
            Портал настроен на тебя. <b>Зажми и держи кнопку</b>, чтобы сократить расстояние до нуля и получить телеграмму от меня 🤍
          </p>
          <button type="button" class="d7-hug-btn" id="d7-hug-btn">
            <span class="d7-hug-fill" id="d7-hug-fill"></span>
            <span class="d7-hug-label" id="d7-hug-label">🤍 Зажми, чтобы обнять Лёшу</span>
          </button>
          <div class="d7-distance-readout" id="d7-dist-readout">Расстояние между нами: сквозь город…</div>
        </div>

        <!-- Печатающаяся телеграмма -->
        <div class="d7-telegram-letter" id="d7-telegram-box">
          <div class="d7-telegram-head">
            <span>💌 ТЕЛЕГРАММА · 0 КМ</span>
            <span>ОТ МАРКО</span>
          </div>
          <div id="d7-telegram-text"></div>
          <div class="d7-telegram-sign" id="d7-telegram-sign">Твой Лёша ❤️</div>
        </div>

        <!-- Билет 2032 + Осколок 2/3 + Кнопка пересылки -->
        <div class="d7-finale-reveal" id="d7-finale-reveal">
          <div class="d7-ticket-2032">
            <div class="d7-ticket-kicker">
              <span>🎫 БИЛЕТ В БУДУЩЕЕ</span>
              <span>31.12.2032</span>
            </div>
            <div class="d7-ticket-title">Наша вселенная утверждена ✨</div>
            <div class="d7-ticket-row">🐾 С нами живёт: <span id="d7-sum-pet">—</span></div>
            <div class="d7-ticket-row">📜 Главный закон: <span id="d7-sum-rule">—</span></div>
            <div class="d7-ticket-row">🎉 31 декабря мы: <span id="d7-sum-nye">—</span></div>
          </div>

          <div class="d7-portal-box">
            <div class="d7-portal-kicker">✂️ Ножницы измерений · Осколок портала 2 из 3</div>
            <div class="d7-shards-row">
              <div class="d7-shard d7-unlocked" title="Осколок 1 (День 6)">💎</div>
              <div class="d7-shard d7-unlocked" title="Осколок 2 (День 7)">💎</div>
              <div class="d7-shard" title="Последний осколок впереди">🔒</div>
            </div>
            <div class="d7-bar-track" style="height: 8px; margin: 6px 0;">
              <div class="d7-bar-fill" style="width: 66%;"></div>
            </div>
            <div class="d7-portal-note">
              Портал заряжен на <b>66%</b>! Остался <b>1 последний осколок</b> — как только соберём 3 из 3, он откроется в реальный мир ✨
            </div>
          </div>

          <button type="button" class="d7-btn" id="d7-copy-btn">
            Скопировать сигнал и отправить Лёше 💌
          </button>
          <button type="button" class="d7-btn d7-gold" id="d7-finish-btn">
            Вернуться к домику 🎄
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  /* ------------------------------------------------------------------------
     3. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
     ------------------------------------------------------------------------ */
  const stagePill = modal.querySelector('#d7-stage-pill');
  const cardEl = modal.querySelector('.d7-card');

  function safeVibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (_) {}
  }

  function triggerRiftTransition(nextStepIdx) {
    safeVibrate([40, 30, 80]);
    flashEl.classList.add('d7-boom');
    setTimeout(() => {
      showStep(nextStepIdx);
      flashEl.classList.remove('d7-boom');
    }, 300);
  }

  function showStep(n) {
    modal.querySelectorAll('.d7-step').forEach((el, idx) => {
      el.classList.toggle('d7-active', idx === n);
    });
    const titles = [
      '✂️ 7 декабря · Ножницы измерений',
      '❄️ Измерение 1/3 · Ледяная стена',
      '🎄 Измерение 2/3 · Новый год 2032',
      '🔮 Измерение 3/3 · Снежный шар',
      '💎 Осколок 2/3 · Сигнал сквозь портал'
    ];
    stagePill.textContent = titles[n] || titles[0];
    cardEl.scrollTop = 0;
    if (n === 3) startSnowGlobe();
    else stopSnowGlobe();
  }

  /* ------------------------------------------------------------------------
     4. МЕХАНИКА РАЗРЕЗА ПАЛЬЦЕМ (НОЖНИЦЫ ИЗМЕРЕНИЙ)
     ------------------------------------------------------------------------ */
  function setupSlashZone(zoneId, onComplete) {
    const zone = modal.querySelector('#' + zoneId);
    const canvas = zone.querySelector('.d7-slash-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;
    let points = [];
    let totalDist = 0;
    let done = false;

    function resize() {
      const rect = zone.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawTrail() {
      const rect = zone.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      if (points.length < 2) return;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Розово-золотое внешнее свечение разлома
      ctx.strokeStyle = 'rgba(255, 77, 141, 0.75)';
      ctx.lineWidth = 14;
      ctx.shadowColor = '#ff4d8d';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.stroke();

      // Яркая золотая сердцевина
      ctx.strokeStyle = '#fff9d6';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.stroke();

      // Искры на кончике пальца
      const last = points[points.length - 1];
      for (let s = 0; s < 5; s++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 6 + Math.random() * 14;
        ctx.fillStyle = s % 2 ? '#ffd166' : '#ff85b3';
        ctx.beginPath();
        ctx.arc(last.x + Math.cos(ang) * rad, last.y + Math.sin(ang) * rad, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function getPos(e) {
      const rect = zone.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    zone.addEventListener('pointerdown', (e) => {
      if (done) return;
      e.preventDefault();
      resize();
      drawing = true;
      points = [getPos(e)];
      totalDist = 0;
      zone.classList.add('d7-slashing');
      if (zone.setPointerCapture) {
        try { zone.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    zone.addEventListener('pointermove', (e) => {
      if (!drawing || done) return;
      e.preventDefault();
      const pos = getPos(e);
      const prev = points[points.length - 1];
      const dx = pos.x - prev.x;
      const dy = pos.y - prev.y;
      const d = Math.hypot(dx, dy);
      if (d > 3) {
        totalDist += d;
        points.push(pos);
        if (points.length > 35) points.shift();
        drawTrail();
        if (totalDist >= 80) {
          done = true;
          drawing = false;
          zone.classList.remove('d7-slashing');
          setTimeout(() => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            onComplete();
          }, 120);
        }
      }
    });

    function endDraw() {
      if (!drawing) return;
      drawing = false;
      zone.classList.remove('d7-slashing');
      if (!done) {
        points = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    zone.addEventListener('pointerup', endDraw);
    zone.addEventListener('pointercancel', endDraw);

    return {
      reset() {
        done = false;
        drawing = false;
        points = [];
        totalDist = 0;
        zone.classList.remove('d7-slashing');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
  }

  const slash0 = setupSlashZone('d7-slash-0', () => triggerRiftTransition(1));
  const slash1 = setupSlashZone('d7-slash-1', () => triggerRiftTransition(2));
  const slash2 = setupSlashZone('d7-slash-2', () => triggerRiftTransition(3));

  /* ------------------------------------------------------------------------
     5. ИЗМЕРЕНИЕ №1: РАЗБЕЙ ЛЕДЯНУЮ СТЕНУ (3 ТАПА)
     ------------------------------------------------------------------------ */
  const iceFrame = modal.querySelector('#d7-ice-frame');
  const iceCracks = modal.querySelector('#d7-ice-cracks');
  const icePill = modal.querySelector('#d7-ice-pill');
  const iceDone = modal.querySelector('#d7-ice-done');
  const iceBadge = modal.querySelector('#d7-ice-badge');
  const iceSub = modal.querySelector('#d7-ice-sub');
  const slash1El = modal.querySelector('#d7-slash-1');

  let iceHits = 0;

  function spawnIceShards(xPct, yPct, count) {
    const emojis = ['❄️', '🧊', '✨', '💎'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'd7-shard-particle';
      p.textContent = emojis[i % emojis.length];
      p.style.left = xPct + '%';
      p.style.top = yPct + '%';
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 150) + 'px');
      p.style.setProperty('--dy', ((Math.random() - 0.5) * 130) + 'px');
      iceFrame.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }

  function renderCracks(level) {
    if (level === 0) {
      iceCracks.innerHTML = '';
      return;
    }
    const crack1 = `
      <path d="M200,150 L172,115 L186,80 M200,150 L232,124 L252,146 M200,150 L184,195"
        fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.92"/>
    `;
    const crack2 = `
      <path d="M200,150 L150,156 L122,126 M200,150 L226,196 L256,222 M172,115 L144,92 M232,124 L258,76 M184,195 L156,238"
        fill="none" stroke="#e0f2fe" stroke-width="3.5" stroke-linecap="round" opacity="0.96"/>
    `;
    iceCracks.innerHTML = level >= 2 ? crack1 + crack2 : crack1;
  }

  iceFrame.addEventListener('click', (e) => {
    if (iceHits >= 3) return;
    iceHits++;
    safeVibrate(iceHits === 3 ? [50, 30, 100] : 35);

    const rect = iceFrame.getBoundingClientRect();
    const xPct = Math.max(15, Math.min(85, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(15, Math.min(85, ((e.clientY - rect.top) / rect.height) * 100));
    spawnIceShards(xPct, yPct, iceHits === 3 ? 12 : 6);

    iceFrame.classList.remove('d7-shake');
    void iceFrame.offsetWidth;
    iceFrame.classList.add('d7-shake');

    renderCracks(iceHits);
    icePill.textContent = '❄️ Тапни по ледяной стене (' + iceHits + ' / 3)';

    if (iceHits >= 3) {
      icePill.classList.add('d7-hidden');
      iceBadge.textContent = '✅ РЕАЛЬНОСТЬ ИСПРАВЛЕНА';
      iceBadge.classList.remove('d7-error');
      iceDone.classList.add('d7-show');
      iceSub.textContent = 'Отлично! Проведи пальцем по полоске ниже, чтобы вырезать портал в наш 2032 год ✨';
      slash1El.classList.remove('d7-hidden');
    }
  });

  /* ------------------------------------------------------------------------
     6. ИЗМЕРЕНИЕ №2: 3 ТОЧКИ 2032 + КОНСТРУКТОР «ДОПИШИ НАШУ ВСЕЛЕННУЮ»
     ------------------------------------------------------------------------ */
  const memoryTexts = [
    '🧶 2032 год, а я до сих пор кручу миньонов между пальцев',
    '🍕 2032 год, а я до сих пор вечно хочу есть',
    '💨 2032 год, а ты до сих пор вечно пукаешь (и я всё равно тебя люблю ❤️)'
  ];
  const foundMemories = new Set();
  const builderEl = modal.querySelector('#d7-builder');
  const slash2El = modal.querySelector('#d7-slash-2');
  const hint2032El = modal.querySelector('#d7-2032-hint');

  const user2032Choices = { pet: null, rule: null, nye: null };

  modal.querySelectorAll('.d7-hotspot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mem);
      if (foundMemories.has(idx)) return;
      foundMemories.add(idx);
      safeVibrate(25);

      btn.classList.add('d7-found');
      btn.textContent = '✓';

      const row = modal.querySelector('#d7-mem-' + idx);
      row.textContent = memoryTexts[idx];
      row.classList.add('d7-found');

      const mc = modal.querySelector('#d7-mem-count');
      if (mc) mc.textContent = String(foundMemories.size);

      if (foundMemories.size === 3) {
        hint2032El.innerHTML = '🎉 Все 3 детали найдены! Теперь <b>допиши нашу вселенную</b> ниже:';
        builderEl.classList.add('d7-show');
        setTimeout(() => {
          builderEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      }
    });
  });

  modal.querySelectorAll('.d7-q-block').forEach((block) => {
    const key = block.dataset.q;
    block.addEventListener('click', (e) => {
      const btn = e.target.closest('.d7-opt-btn');
      if (!btn) return;
      safeVibrate(18);
      block.querySelectorAll('.d7-opt-btn').forEach((b) => b.classList.toggle('d7-selected', b === btn));
      user2032Choices[key] = btn.dataset.val;

      if (user2032Choices.pet && user2032Choices.rule && user2032Choices.nye) {
        slash2El.classList.remove('d7-hidden');
        setTimeout(() => {
          slash2El.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. ИЗМЕРЕНИЕ №3: ИНТЕРАКТИВНЫЙ СНЕЖНЫЙ ШАР (ПОТРИ ИЛИ ПОТРЯСИ)
     ------------------------------------------------------------------------ */
  const globeDome = modal.querySelector('#d7-globe-dome');
  const globeCanvas = modal.querySelector('#d7-globe-canvas');
  const globeCtx = globeCanvas.getContext('2d');
  const globeFill = modal.querySelector('#d7-globe-fill');
  const globeStatus = modal.querySelector('#d7-globe-status');

  let globeAnimId = null;
  let globeParticles = [];
  let globeEnergy = 0; // 0..100
  let globeBoost = 0;
  let globeCompleted = false;
  let rubbing = false;
  let lastRub = null;

  function initGlobeParticles(w, h) {
    globeParticles = [];
    for (let i = 0; i < 65; i++) {
      globeParticles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 2.8,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.4 + Math.random() * 0.9,
        gold: i % 3 === 0
      });
    }
  }

  function addGlobeCharge(amount) {
    if (globeCompleted) return;
    globeBoost = Math.min(9, globeBoost + amount * 0.35);
    globeEnergy = Math.min(100, globeEnergy + amount);
    globeFill.style.width = globeEnergy + '%';
    globeStatus.textContent = '❄️ Раскручиваем золотую метель: ' + Math.round(globeEnergy) + '%';

    if (globeEnergy >= 100) {
      globeCompleted = true;
      globeStatus.textContent = '💎 Осколок №2 всплыл! Открываем сигнал…';
      safeVibrate([60, 40, 120]);
      setTimeout(() => {
        populateTicket2032();
        triggerRiftTransition(4);
      }, 650);
    }
  }

  function startSnowGlobe() {
    const rect = globeDome.getBoundingClientRect();
    const size = Math.max(200, rect.width || 240);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    globeCanvas.width = size * dpr;
    globeCanvas.height = size * dpr;
    globeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initGlobeParticles(size, size);

    function frame() {
      globeCtx.clearRect(0, 0, size, size);
      globeBoost *= 0.96;
      const speedMul = 1 + globeBoost;

      for (const p of globeParticles) {
        p.x += (p.vx + Math.sin(p.y * 0.04) * 0.5) * speedMul;
        p.y += p.vy * speedMul;
        if (globeBoost > 1.5) {
          const cx = size / 2;
          const cy = size / 2;
          const dx = p.x - cx;
          const dy = p.y - cy;
          p.x += -dy * 0.018 * globeBoost * 0.35;
          p.y += dx * 0.018 * globeBoost * 0.35;
        }
        if (p.y > size + 6) { p.y = -6; p.x = Math.random() * size; }
        if (p.y < -6) p.y = size + 6;
        if (p.x > size + 6) p.x = -6;
        if (p.x < -6) p.x = size + 6;

        globeCtx.fillStyle = p.gold ? 'rgba(255, 224, 130, 0.95)' : 'rgba(255, 255, 255, 0.88)';
        globeCtx.beginPath();
        globeCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        globeCtx.fill();
      }
      globeAnimId = requestAnimationFrame(frame);
    }
    stopSnowGlobe();
    globeAnimId = requestAnimationFrame(frame);
  }

  function stopSnowGlobe() {
    if (globeAnimId) {
      cancelAnimationFrame(globeAnimId);
      globeAnimId = null;
    }
  }

  globeDome.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    rubbing = true;
    lastRub = { x: e.clientX, y: e.clientY };
    addGlobeCharge(5);
  });
  globeDome.addEventListener('pointermove', (e) => {
    if (!rubbing || globeCompleted) return;
    e.preventDefault();
    if (lastRub) {
      const dist = Math.hypot(e.clientX - lastRub.x, e.clientY - lastRub.y);
      if (dist > 6) {
        addGlobeCharge(Math.min(4.5, dist * 0.14));
        lastRub = { x: e.clientX, y: e.clientY };
      }
    }
  });
  const endRub = () => { rubbing = false; lastRub = null; };
  globeDome.addEventListener('pointerup', endRub);
  globeDome.addEventListener('pointercancel', endRub);

  // Реакция на встряхивание телефона (если поддерживается браузером)
  window.addEventListener('devicemotion', (e) => {
    if (!modal.classList.contains('d7-open') || globeCompleted) return;
    const step3 = modal.querySelector('#d7-step-3');
    if (!step3.classList.contains('d7-active')) return;
    const acc = e.accelerationIncludingGravity;
    if (!acc) return;
    const force = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
    if (force > 22) addGlobeCharge(7);
  });

  /* ------------------------------------------------------------------------
     8. ШАГ 4: ТЕЛЕГРАММА С ПУЛЬСОМ (0 КМ) + ПЕЧАТЬ ПИСЬМА + КОПИРОВАНИЕ В ТГ
     ------------------------------------------------------------------------ */
  const TELEGRAM_TEXT =
    'Котик, так жаль, что ты на расстоянии. Мне так хочется сейчас тебя прижать, обнять крепко-крепко и согреть. ' +
    'Мне так не хватает твоего присутствия. Спасибо, что ты со мной, мой маленький следопыт. ' +
    'Я тебя безумно сильно люблю, моя звёздочка ❤️';

  const pulseWrap = modal.querySelector('#d7-pulse-wrap');
  const hugBtn = modal.querySelector('#d7-hug-btn');
  const hugFill = modal.querySelector('#d7-hug-fill');
  const hugLabel = modal.querySelector('#d7-hug-label');
  const distReadout = modal.querySelector('#d7-dist-readout');
  const telegramBox = modal.querySelector('#d7-telegram-box');
  const telegramTextEl = modal.querySelector('#d7-telegram-text');
  const telegramSign = modal.querySelector('#d7-telegram-sign');
  const finaleReveal = modal.querySelector('#d7-finale-reveal');
  const copyBtn = modal.querySelector('#d7-copy-btn');

  let hugProgress = 0;
  let hugTimer = null;
  let hugDone = false;
  let typeTimer = null;

  function populateTicket2032() {
    modal.querySelector('#d7-sum-pet').textContent = user2032Choices.pet || 'собачка 🐶';
    modal.querySelector('#d7-sum-rule').textContent = user2032Choices.rule || 'холодильник всегда забит';
    modal.querySelector('#d7-sum-nye').textContent = user2032Choices.nye || 'едим салаты под «Звёздочку» и ржём';
  }

  function startTypewriter() {
    if (typeTimer) clearInterval(typeTimer);
    telegramTextEl.textContent = '';
    telegramSign.classList.remove('d7-show');
    telegramBox.classList.add('d7-show');

    let i = 0;
    typeTimer = setInterval(() => {
      i++;
      telegramTextEl.textContent = TELEGRAM_TEXT.slice(0, i);
      if (i >= TELEGRAM_TEXT.length) {
        clearInterval(typeTimer);
        typeTimer = null;
        telegramSign.classList.add('d7-show');
        setTimeout(() => {
          finaleReveal.classList.add('d7-show');
          finaleReveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 450);
      }
    }, 32);
  }

  function startHold(e) {
    if (hugDone) return;
    e.preventDefault();
    hugBtn.classList.add('d7-holding');
    hugLabel.textContent = '💓 Передаю обнимашку сквозь портал…';

    if (hugTimer) clearInterval(hugTimer);
    hugTimer = setInterval(() => {
      hugProgress = Math.min(100, hugProgress + 3.4);
      hugFill.style.width = hugProgress + '%';
      const kmLeft = Math.max(0, ((100 - hugProgress) / 100 * 5.2)).toFixed(1);
      distReadout.textContent = hugProgress < 100
        ? 'Расстояние сокращается: ' + kmLeft + ' км…'
        : '✨ Расстояние: 0.0 км — ты рядом!';

      if (Math.round(hugProgress) % 25 === 0) safeVibrate([30, 50, 30]);

      if (hugProgress >= 100) {
        clearInterval(hugTimer);
        hugTimer = null;
        hugDone = true;
        hugBtn.classList.remove('d7-holding');
        safeVibrate([70, 40, 120]);
        setTimeout(() => {
          pulseWrap.classList.add('d7-hidden');
          startTypewriter();
        }, 320);
      }
    }, 90);
  }

  function cancelHold() {
    if (hugDone) return;
    hugBtn.classList.remove('d7-holding');
    if (hugTimer) {
      clearInterval(hugTimer);
      hugTimer = null;
    }
    hugLabel.textContent = '🤍 Зажми и не отпускай до 100%';
  }

  hugBtn.addEventListener('pointerdown', startHold);
  hugBtn.addEventListener('pointerup', cancelHold);
  hugBtn.addEventListener('pointercancel', cancelHold);
  hugBtn.addEventListener('pointerleave', cancelHold);

  copyBtn.addEventListener('click', () => {
    const pet = user2032Choices.pet || 'собачка 🐶';
    const rule = user2032Choices.rule || 'холодильник всегда забит';
    const nye = user2032Choices.nye || 'едим салаты под «Звёздочку»';
    const msg =
      '✂️ Прошла 7-й день и прорезала все 3 измерения! ' +
      'Разбила ледяную стену, забрала Осколок 2/3 и настроила наш 2032-й: ' +
      'с нами — ' + pet + ', главный закон — «' + rule + '», а 31 декабря мы ' + nye + '. ' +
      'Обняла тебя сквозь портал, мой Марко ❤️';

    function markCopied() {
      safeVibrate(35);
      copyBtn.textContent = '✅ Скопировано! Вставляй и кидай Лёше 💌';
      setTimeout(() => {
        copyBtn.textContent = 'Скопировать сигнал и отправить Лёше 💌';
      }, 3200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(markCopied).catch(() => fallbackCopy(msg, markCopied));
    } else {
      fallbackCopy(msg, markCopied);
    }
  });

  function fallbackCopy(text, onOk) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
    onOk();
  }

  /* ------------------------------------------------------------------------
     9. СБРОС, ОТКРЫТИЕ И ПЕРЕХВАТ 7-ГО ОКОШКА В ДОМИКЕ
     ------------------------------------------------------------------------ */
  function resetDay7() {
    slash0.reset();
    slash1.reset();
    slash2.reset();

    iceHits = 0;
    renderCracks(0);
    icePill.textContent = '❄️ Тапни по ледяной стене (0 / 3)';
    icePill.classList.remove('d7-hidden');
    iceBadge.textContent = '⚠️ ОШИБКА РЕАЛЬНОСТИ';
    iceBadge.classList.add('d7-error');
    iceDone.classList.remove('d7-show');
    iceSub.textContent = 'Мы попали во вселенную, где мы так и не помирились и отгородились огромной ледяной стеной. Разбей её тремя тапами!';
    slash1El.classList.add('d7-hidden');

    foundMemories.clear();
    hint2032El.innerHTML = 'Нажми на <b>3 светящиеся звёздочки</b> на картинке, чтобы заглянуть в наш 2032-й (<span id="d7-mem-count">0</span>/3)';
    modal.querySelectorAll('.d7-hotspot').forEach((b) => {
      b.classList.remove('d7-found');
      b.textContent = '✨';
    });
    for (let i = 0; i < 3; i++) {
      const row = modal.querySelector('#d7-mem-' + i);
      row.textContent = '🔒 Воспоминание №' + (i + 1) + ' спрятано на картинке…';
      row.classList.remove('d7-found');
    }
    user2032Choices.pet = null;
    user2032Choices.rule = null;
    user2032Choices.nye = null;
    modal.querySelectorAll('.d7-opt-btn').forEach((b) => b.classList.remove('d7-selected'));
    builderEl.classList.remove('d7-show');
    slash2El.classList.add('d7-hidden');

    globeEnergy = 0;
    globeBoost = 0;
    globeCompleted = false;
    globeFill.style.width = '0%';
    globeStatus.textContent = 'Раскрути метель внутри шара: 0%';

    hugProgress = 0;
    hugDone = false;
    if (hugTimer) { clearInterval(hugTimer); hugTimer = null; }
    if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
    pulseWrap.classList.remove('d7-hidden');
    hugBtn.classList.remove('d7-holding');
    hugFill.style.width = '0%';
    hugLabel.textContent = '🤍 Зажми, чтобы обнять Лёшу';
    distReadout.textContent = 'Расстояние между нами: сквозь город…';
    telegramBox.classList.remove('d7-show');
    telegramSign.classList.remove('d7-show');
    finaleReveal.classList.remove('d7-show');

    showStep(0);
  }

  function openDay7Modal() {
    document.querySelectorAll('.modal-overlay.open').forEach((ov) => {
      const closeBtn = ov.querySelector('.modal-close-btn');
      if (closeBtn) closeBtn.click();
      ov.classList.remove('open');
    });
    resetDay7();
    modal.classList.add('d7-open');
  }

  function closeDay7Modal() {
    stopSnowGlobe();
    if (hugTimer) { clearInterval(hugTimer); hugTimer = null; }
    if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
    modal.classList.remove('d7-open');
  }

  modal.querySelector('#d7-close-x').addEventListener('click', closeDay7Modal);
  modal.querySelector('#d7-finish-btn').addEventListener('click', closeDay7Modal);

  // Перехватываем клик по 7-му окошку (уважая проверку даты и тест-режим домика)
  document.addEventListener('click', (e) => {
    const win7 = e.target.closest('.advent-window[data-day="7"]');
    if (!win7) return;
    setTimeout(() => {
      const stdModalOpen = document.querySelector('.modal-overlay.open');
      if (win7.classList.contains('is-opened') || stdModalOpen) {
        openDay7Modal();
      }
    }, 60);
  });
})();
