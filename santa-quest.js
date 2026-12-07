/* ==========================================================================
   ИНТЕРАКТИВ НА ДОМИКЕ v3: ДЕД МОРОЗ, СУГРОБ, МАКСИМАЛИСТСКИЙ КОНВЕРТ И ПИСЬМО СО СЛЁЗАМИ
   Загрузи этот файл на GitHub как santa-quest.js (с заменой старого).
   Работает полностью без звука — идеально для мобильного Telegram.
   ========================================================================== */
(function () {
  const oldRoot = document.getElementById('sq-root');
  if (oldRoot) oldRoot.remove();
  const oldSpot = document.getElementById('sq-snow-spot');
  if (oldSpot) oldSpot.remove();
  const oldCss = document.getElementById('sq-styles-v2') || document.getElementById('sq-styles-v3');
  if (oldCss) oldCss.remove();

  if (!document.getElementById('sq-fonts-v2')) {
    const f = document.createElement('link');
    f.id = 'sq-fonts-v2';
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Nunito:wght@600;700;800;900&display=swap';
    document.head.appendChild(f);
  }

  const style = document.createElement('style');
  style.id = 'sq-styles-v3';
  style.textContent = `
    /* ===== СПРЯТАННЫЙ МЕШОК ВНИЗУ СТРАНИЦЫ ===== */
    #sq-snow-spot {
      position: relative;
      display: none;
      margin: 26px auto 34px;
      width: min(92vw, 380px);
      padding: 18px 16px;
      border-radius: 24px;
      background:
        radial-gradient(circle at 50% 45%, rgba(255, 214, 120, 0.24) 0%, rgba(190, 18, 60, 0.14) 55%, rgba(10, 18, 42, 0.88) 100%);
      border: 2px dashed rgba(246, 206, 125, 0.72);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55), 0 0 28px rgba(255, 209, 102, 0.18);
      text-align: center;
      cursor: pointer;
      color: #fff6dc;
      font-family: 'Nunito', system-ui, sans-serif;
      animation: sqSpotGlow 2.4s ease-in-out infinite;
    }
    #sq-snow-spot.sq-show { display: block; }
    @keyframes sqSpotGlow {
      0%, 100% { box-shadow: 0 14px 36px rgba(0,0,0,.55), 0 0 16px rgba(255,209,102,.18); transform: translateY(0); }
      50% { box-shadow: 0 18px 42px rgba(0,0,0,.65), 0 0 34px rgba(255,209,102,.42); transform: translateY(-3px); }
    }
    .sq-spot-title { font-size: 0.92rem; font-weight: 900; color: #fde68a; margin-top: 6px; }
    .sq-spot-sub { font-size: 0.78rem; color: #cbd5f0; margin-top: 3px; }

    #sq-compass {
      position: fixed;
      left: 50%;
      bottom: 14px;
      transform: translateX(-50%);
      z-index: 9940;
      display: none;
      align-items: center;
      gap: 7px;
      padding: 9px 15px;
      border-radius: 999px;
      background: rgba(12, 19, 44, 0.94);
      border: 1.5px solid #f6ce7d;
      color: #fde68a;
      font-family: 'Nunito', sans-serif;
      font-size: 0.78rem;
      font-weight: 800;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.65);
      cursor: pointer;
      white-space: nowrap;
    }
    #sq-compass.sq-show { display: inline-flex; }

    #sq-mini-mail {
      position: fixed;
      left: 14px;
      bottom: 16px;
      z-index: 9940;
      display: none;
      align-items: center;
      gap: 6px;
      padding: 8px 13px;
      border-radius: 999px;
      border: 1.5px solid rgba(246, 206, 125, 0.75);
      background: rgba(13, 21, 46, 0.92);
      color: #fde68a;
      font-family: 'Nunito', sans-serif;
      font-size: 0.76rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.55);
    }
    #sq-mini-mail.sq-show { display: inline-flex; }

    /* ===== МОДАЛЬНОЕ ОКНО КВЕСТА ===== */
    .sq-overlay {
      position: fixed;
      inset: 0;
      z-index: 9995;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 12px;
      background:
        radial-gradient(circle at 50% 15%, rgba(255, 200, 102, 0.16) 0%, transparent 52%),
        radial-gradient(circle at 50% 90%, rgba(136, 19, 55, 0.25) 0%, transparent 58%),
        rgba(5, 9, 22, 0.95);
      backdrop-filter: blur(7px);
      font-family: 'Nunito', system-ui, sans-serif;
      color: #fdf6e7;
    }
    .sq-overlay.sq-open { display: flex; animation: sqFadeIn 0.38s ease; }
    @keyframes sqFadeIn { from { opacity: 0; } to { opacity: 1; } }

    #sq-bg-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    .sq-card {
      position: relative;
      z-index: 2;
      width: min(95vw, 450px);
      max-height: 92dvh;
      overflow-y: auto;
      overflow-x: hidden;
      border-radius: 26px;
      padding: 16px 16px 20px;
      background:
        radial-gradient(ellipse at 50% 0%, rgba(255, 214, 133, 0.1) 0%, transparent 55%),
        linear-gradient(170deg, #111b3a 0%, #141c3c 55%, #0a1024 100%);
      border: 2px solid rgba(246, 206, 125, 0.72);
      box-shadow:
        0 0 0 4px rgba(246, 206, 125, 0.1),
        0 26px 70px rgba(0, 0, 0, 0.88),
        inset 0 0 32px rgba(255, 209, 120, 0.07);
      text-align: center;
      overscroll-behavior: contain;
    }

    .sq-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 13px;
    }
    .sq-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(246, 206, 125, 0.14);
      border: 1px solid rgba(246, 206, 125, 0.52);
      color: #fde68a;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .sq-close {
      appearance: none;
      cursor: pointer;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 206, 125, 0.45);
      background: rgba(9, 15, 34, 0.88);
      color: #fde68a;
      font-size: 0.95rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .sq-close:active { transform: scale(0.92); }

    .sq-step { display: none; animation: sqStepIn 0.42s cubic-bezier(0.22, 1, 0.36, 1); }
    .sq-step.sq-active { display: block; }
    @keyframes sqStepIn {
      from { opacity: 0; transform: translateY(10px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .sq-hidden { display: none !important; }

    .sq-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.62rem;
      font-weight: 700;
      color: #fff4d6;
      line-height: 1.15;
      margin-bottom: 6px;
    }
    .sq-sub {
      font-size: 0.85rem;
      line-height: 1.44;
      color: #cbd5f0;
      margin-bottom: 12px;
    }

    /* ===== ШАГ 1: ДЕД МОРОЗ ===== */
    .sq-portrait {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      border-radius: 18px;
      overflow: hidden;
      border: 2px solid rgba(246, 206, 125, 0.72);
      margin-bottom: 12px;
      background: #132046;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.6);
    }
    .sq-portrait img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .sq-portrait-fade {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(9, 14, 34, 0.8) 0%, transparent 35%);
      pointer-events: none;
    }
    .sq-speaker {
      position: absolute;
      left: 11px;
      bottom: 10px;
      padding: 4px 12px;
      border-radius: 999px;
      background: linear-gradient(135deg, #9f1239, #6b0f27);
      border: 1.5px solid #f6ce7d;
      color: #fff6dc;
      font-size: 0.75rem;
      font-weight: 800;
    }
    .sq-dialog {
      padding: 13px 14px;
      border-radius: 16px;
      background: rgba(14, 22, 48, 0.94);
      border: 1.4px solid rgba(246, 206, 125, 0.42);
      text-align: left;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.15rem;
      font-weight: 600;
      line-height: 1.42;
      color: #fff5e4;
      margin-bottom: 13px;
      min-height: 82px;
    }

    .sq-btn {
      appearance: none;
      cursor: pointer;
      width: 100%;
      padding: 12px 15px;
      border-radius: 14px;
      border: 1.5px solid rgba(246, 206, 125, 0.5);
      background: linear-gradient(135deg, rgba(30, 44, 86, 0.92), rgba(18, 28, 58, 0.96));
      color: #fff6e5;
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 800;
      text-align: left;
      line-height: 1.32;
      margin-top: 8px;
      touch-action: manipulation;
    }
    .sq-btn.sq-danger {
      border-color: rgba(251, 113, 133, 0.65);
      background: linear-gradient(135deg, rgba(114, 22, 52, 0.9), rgba(70, 14, 36, 0.95));
    }
    .sq-btn.sq-gold {
      text-align: center;
      border-radius: 999px;
      border: 2px solid #fff4d2;
      background: linear-gradient(135deg, #fff1ba 0%, #f5c35b 52%, #d98a1e 100%);
      color: #3f1a04;
      font-size: 0.93rem;
      font-weight: 900;
      box-shadow: 0 10px 26px rgba(245, 195, 91, 0.34);
    }
    .sq-btn:active { transform: scale(0.97); }

    /* ===== ШАГ 2: РАСКОПКИ СУГРОБА ===== */
    .sq-dig-stage {
      position: relative;
      width: 100%;
      height: 235px;
      border-radius: 18px;
      overflow: hidden;
      border: 2px solid rgba(246, 206, 125, 0.68);
      background:
        radial-gradient(circle at 50% 50%, rgba(255, 214, 120, 0.28) 0%, transparent 56%),
        linear-gradient(180deg, #122146 0%, #1b2f5c 100%);
      box-shadow: inset 0 0 36px rgba(0, 0, 0, 0.55);
      margin-bottom: 10px;
      user-select: none;
      -webkit-user-select: none;
    }
    .sq-sack-under {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }
    #sq-dig-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      cursor: grab;
      touch-action: none;
      transition: opacity 0.55s ease;
    }
    #sq-dig-canvas.sq-done { opacity: 0; pointer-events: none; }

    .sq-bar-wrap {
      width: 100%;
      height: 9px;
      border-radius: 999px;
      background: rgba(8, 12, 28, 0.85);
      border: 1px solid rgba(246, 206, 125, 0.38);
      overflow: hidden;
      margin-bottom: 10px;
    }
    .sq-bar-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #93c5fd, #fde047, #f59e0b);
      transition: width 0.1s ease;
    }

    /* ===== ШАГ 3: МАКСИМАЛИСТСКИЙ УЮТНЫЙ 3D-КОНВЕРТ ===== */
    .sq-whisper {
      display: inline-block;
      padding: 5px 13px;
      border-radius: 999px;
      background: rgba(255, 224, 150, 0.12);
      border: 1px dashed rgba(246, 206, 125, 0.55);
      color: #fde68a;
      font-size: 0.76rem;
      font-weight: 800;
      margin-bottom: 10px;
    }

    .sq-env-arena {
      position: relative;
      padding: 46px 6px 16px;
      margin: 0 auto 12px;
      border-radius: 22px;
      background:
        radial-gradient(circle at 50% 58%, rgba(255, 198, 92, 0.24) 0%, rgba(159, 18, 57, 0.12) 50%, transparent 78%);
    }

    .sq-env-stage {
      position: relative;
      perspective: 1200px;
      margin: 0 auto;
      width: min(100%, 348px);
      height: 226px;
      user-select: none;
      -webkit-user-select: none;
    }

    /* Задняя стенка конверта + бордово-золотая звёздная подкладка внутри */
    .sq-env {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 14px;
      background:
        radial-gradient(circle at 20% 25%, rgba(253, 224, 71, 0.25) 0 2px, transparent 2.5px),
        radial-gradient(circle at 78% 30%, rgba(253, 224, 71, 0.25) 0 2px, transparent 2.5px),
        radial-gradient(circle at 50% 18%, rgba(253, 224, 71, 0.3) 0 2.5px, transparent 3px),
        linear-gradient(160deg, #6e1028 0%, #48091b 100%);
      box-shadow:
        0 24px 52px rgba(0, 0, 0, 0.72),
        0 0 36px rgba(246, 206, 125, 0.22);
      transform-style: preserve-3d;
    }

    /* Листок внутри кармана конверта — идеально выезжает ИЗНУТРИ */
    .sq-pull-sheet {
      position: absolute;
      left: 7%;
      right: 7%;
      bottom: 14px;
      height: 170px;
      border-radius: 8px;
      background-color: #fbf5e6;
      background-image:
        linear-gradient(90deg, transparent 22px, rgba(214, 72, 86, 0.38) 22px, rgba(214, 72, 86, 0.38) 23.5px, transparent 23.5px),
        repeating-linear-gradient(to bottom, transparent 0 21px, rgba(100, 140, 200, 0.28) 21px 22px);
      border: 1.5px solid #d5c199;
      box-shadow: 0 -4px 18px rgba(0, 0, 0, 0.25);
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 12px 14px 0 32px;
      color: #3f2612;
      pointer-events: none;
      touch-action: none;
      transform: translateY(0);
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .sq-pull-pill {
      display: inline-block;
      padding: 4px 11px;
      border-radius: 999px;
      background: #9f1239;
      color: #fff6dc;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.02em;
      box-shadow: 0 4px 12px rgba(159, 18, 57, 0.4);
      opacity: 0;
      transition: opacity 0.35s ease 0.25s;
    }
    .sq-pull-preview {
      margin-top: 8px;
      font-family: 'Caveat', cursive;
      font-size: 1.25rem;
      color: #1c2c52;
      opacity: 0.75;
    }
    .sq-env.sq-opened .sq-pull-sheet {
      transform: translateY(-68px);
      pointer-events: auto;
      cursor: grab;
    }
    .sq-env.sq-opened .sq-pull-pill {
      opacity: 1;
      animation: sqPullBounce 1.5s ease-in-out infinite;
    }
    @keyframes sqPullBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }

    /* Передний карман конверта (скрывает нижнюю часть листка!) */
    .sq-env-pocket {
      position: absolute;
      inset: 0;
      z-index: 5;
      border-radius: 14px;
      overflow: hidden;
      pointer-events: none;
    }
    /* Левый и правый внутренние клапаны */
    .sq-env-pocket::before {
      content: '';
      position: absolute;
      inset: 0;
      background:
        repeating-linear-gradient(45deg, rgba(146, 102, 48, 0.035) 0 2px, transparent 2px 6px),
        linear-gradient(155deg, #f6e7cb 0%, #e7cda0 100%);
      clip-path: polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%);
      box-shadow: inset 0 0 22px rgba(120, 78, 28, 0.25);
    }
    /* Нижний треугольный сгиб с мягкой тенью */
    .sq-env-pocket::after {
      content: '';
      position: absolute;
      inset: 0;
      background:
        repeating-linear-gradient(-45deg, rgba(146, 102, 48, 0.03) 0 2px, transparent 2px 6px),
        linear-gradient(180deg, #f9eed8 0%, #ebd2a8 70%, #dfc08c 100%);
      clip-path: polygon(0 100%, 50% 44%, 100% 100%);
      filter: drop-shadow(0 -3px 6px rgba(92, 54, 16, 0.22));
    }

    /* Новогодняя полосатая рамка по краю конверта */
    .sq-env-border {
      position: absolute;
      inset: 0;
      z-index: 6;
      border-radius: 14px;
      border: 3px solid transparent;
      background:
        repeating-linear-gradient(
          -45deg,
          #9f1239 0 9px,
          #f8edd8 9px 15px,
          #d49b35 15px 24px,
          #f8edd8 24px 30px
        ) border-box;
      -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
    }

    /* Винтажная марка с зубчиками и штемпель */
    .sq-stamp-box {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 7;
      width: 50px;
      height: 58px;
      padding: 4px;
      background: linear-gradient(160deg, #1b3b6f, #0f2347);
      border: 2px dotted #f8edd8;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.28);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #fde68a;
      pointer-events: none;
    }
    .sq-stamp-box span { font-size: 1.35rem; line-height: 1; }
    .sq-stamp-box small { font-size: 0.44rem; font-weight: 900; letter-spacing: 0.04em; margin-top: 3px; text-transform: uppercase; }

    .sq-postmark {
      position: absolute;
      top: 14px;
      right: 52px;
      z-index: 7;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 1.5px dashed rgba(136, 19, 55, 0.55);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: rgba(136, 19, 55, 0.72);
      font-size: 0.46rem;
      font-weight: 900;
      text-transform: uppercase;
      transform: rotate(-14deg);
      pointer-events: none;
      line-height: 1.15;
    }

    /* Золотой шпагат и аккуратная адресация на переднем кармане */
    .sq-twine-h {
      position: absolute;
      left: 0; right: 0; top: 50%;
      height: 3px;
      z-index: 7;
      background: repeating-linear-gradient(90deg, #d99b26 0 6px, #f7df99 6px 10px, #9a6510 10px 12px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
      pointer-events: none;
      transition: opacity 0.35s ease;
    }
    .sq-env.sq-opened .sq-twine-h { opacity: 0; }

    .sq-addr {
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 13px;
      z-index: 7;
      text-align: left;
      pointer-events: none;
      background: rgba(251, 244, 228, 0.76);
      padding: 7px 11px 6px;
      border-radius: 9px;
      border: 1px solid rgba(180, 134, 66, 0.35);
    }
    .sq-addr-row {
      display: flex;
      align-items: baseline;
      gap: 7px;
      border-bottom: 1px dotted rgba(116, 76, 30, 0.42);
      padding-bottom: 2px;
      margin-bottom: 5px;
    }
    .sq-addr-row:last-child { margin-bottom: 0; border-bottom: none; padding-bottom: 0; }
    .sq-addr-row span { font-size: 0.64rem; font-weight: 800; text-transform: uppercase; color: #7c5223; }
    .sq-addr-row b { font-family: 'Caveat', cursive; font-size: 1.32rem; color: #26180d; line-height: 1; }

    /* Верхний 3D-клапан конверта */
    .sq-env-flap {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 56%;
      transform-origin: top center;
      transition: transform 0.85s cubic-bezier(0.34, 1.2, 0.64, 1);
      z-index: 8;
      pointer-events: none;
      transform-style: preserve-3d;
    }
    .sq-env-flap::before {
      content: '';
      position: absolute;
      inset: 0;
      background:
        repeating-linear-gradient(45deg, rgba(146, 102, 48, 0.03) 0 2px, transparent 2px 6px),
        linear-gradient(180deg, #f9eed9 0%, #e5c693 100%);
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      filter: drop-shadow(0 6px 8px rgba(68, 38, 10, 0.32));
    }
    .sq-env.sq-opened .sq-env-flap {
      transform: rotateX(176deg);
      z-index: 2;
    }

    /* Органическая сургучная печать (SVG-клякса воска) */
    .sq-seal-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -48%);
      z-index: 10;
      width: 78px;
      height: 78px;
      border: none;
      background: transparent;
      padding: 0;
      cursor: pointer;
      touch-action: none;
      filter: drop-shadow(0 8px 16px rgba(68, 5, 22, 0.65));
      transition: transform 0.16s ease, opacity 0.35s ease;
      animation: sqSealBreath 2.2s ease-in-out infinite;
    }
    @keyframes sqSealBreath {
      0%, 100% { filter: drop-shadow(0 8px 16px rgba(68, 5, 22, 0.65)); }
      50% { filter: drop-shadow(0 8px 24px rgba(245, 195, 91, 0.72)); }
    }
    .sq-seal-btn.sq-holding {
      animation: none;
      transform: translate(-50%, -48%) scale(0.91);
      filter: drop-shadow(0 0 24px rgba(253, 224, 71, 0.95));
    }
    .sq-env.sq-opened .sq-seal-btn {
      opacity: 0;
      transform: translate(-50%, -48%) scale(1.45);
      pointer-events: none;
    }

    .sq-spark {
      position: absolute;
      width: 8px; height: 8px;
      border-radius: 50%;
      background: radial-gradient(circle, #fff9d6 0%, #f59e0b 65%, transparent 100%);
      pointer-events: none;
      z-index: 20;
    }

    /* ===== ШАГ 4: КРАСИВОЕ ТЕТРАДНОЕ ПИСЬМО С ЖИВЫМИ СЛЁЗАМИ ===== */
    .sq-candle-glow { position: relative; padding: 6px 2px 8px; }
    .sq-candle-glow::before {
      content: '';
      position: absolute;
      inset: -14px;
      background: radial-gradient(circle at 50% 45%, rgba(255, 198, 102, 0.24) 0%, transparent 66%);
      pointer-events: none;
      animation: sqCandle 3.6s ease-in-out infinite alternate;
    }
    @keyframes sqCandle {
      from { opacity: 0.72; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1.04); }
    }

    .sq-paper {
      position: relative;
      margin: 0 auto 14px;
      padding: 28px 20px 66px 46px;
      border-radius: 5px 14px 14px 5px;
      background-color: #f9f2e2;
      background-image:
        radial-gradient(ellipse at 82% 85%, rgba(168, 128, 72, 0.2) 0%, transparent 55%),
        radial-gradient(ellipse at 18% 12%, rgba(255, 252, 240, 0.65) 0%, transparent 45%),
        linear-gradient(90deg, transparent 34px, rgba(214, 72, 86, 0.44) 34px, rgba(214, 72, 86, 0.44) 35.5px, transparent 35.5px),
        repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, rgba(96, 134, 194, 0.3) 33px, rgba(96, 134, 194, 0.3) 34.2px);
      background-position: 0 0, 0 0, 0 0, 0 22px;
      color: #1b2c52;
      text-align: left;
      box-shadow:
        0 22px 52px rgba(0, 0, 0, 0.72),
        0 2px 0 rgba(255, 248, 232, 0.75) inset,
        inset 0 0 42px rgba(152, 114, 62, 0.24);
      transform: rotate(-0.6deg);
      overflow: hidden;
      cursor: pointer;
    }
    .sq-paper::after {
      content: '';
      position: absolute;
      left: 0; right: 0; top: 48%;
      height: 20px;
      background: linear-gradient(to bottom, rgba(112, 84, 48, 0.09), rgba(255, 255, 255, 0.3), rgba(112, 84, 48, 0.06));
      pointer-events: none;
      z-index: 1;
    }

    #sq-tears-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 4;
    }

    .sq-line {
      position: relative;
      z-index: 2;
      font-family: 'Caveat', cursive;
      font-size: clamp(1.62rem, 6.2vw, 1.98rem);
      font-weight: 600;
      line-height: 34.2px;
      color: #192b54;
      margin: 0 0 4px;
      opacity: 0;
      transform: translateY(7px);
      transition: opacity 0.95s ease, transform 0.95s ease;
    }
    .sq-line.sq-in { opacity: 1; transform: translateY(0); }
    .sq-line.sq-strong { font-weight: 700; color: #122146; }

    .sq-smudge-word {
      position: relative;
      display: inline-block;
      transition: text-shadow 1.6s ease;
    }
    .sq-smudge-word.sq-wet {
      text-shadow: 0 0 5px rgba(28, 62, 138, 0.55), 1px 2px 8px rgba(38, 82, 168, 0.45);
    }
    .sq-smudge-word::after {
      content: '';
      position: absolute;
      left: 50%; bottom: -4px;
      width: 44px; height: 26px;
      transform: translateX(-50%) scale(0.15);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(42, 82, 166, 0.28) 0%, rgba(72, 118, 204, 0.14) 55%, transparent 78%);
      opacity: 0;
      transition: transform 1.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease;
      pointer-events: none;
    }
    .sq-smudge-word.sq-wet::after { transform: translateX(-50%) scale(1.25); opacity: 1; }

    .sq-sign {
      position: absolute;
      right: 18px;
      bottom: 16px;
      z-index: 3;
      font-family: 'Caveat', cursive;
      font-size: 1.55rem;
      font-weight: 700;
      color: #7c2135;
      opacity: 0;
      transition: opacity 0.9s ease;
    }
    .sq-sign.sq-in { opacity: 1; }

    .sq-stamp {
      position: absolute;
      left: 44px;
      bottom: 13px;
      z-index: 3;
      padding: 5px 10px;
      border-radius: 7px;
      border: 2px solid rgba(168, 108, 18, 0.85);
      background: rgba(254, 243, 199, 0.78);
      color: #854d0e;
      font-family: 'Nunito', sans-serif;
      font-size: 0.56rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      text-align: center;
      line-height: 1.2;
      transform: rotate(-8deg) scale(2.1);
      opacity: 0;
      pointer-events: none;
      transition: transform 0.38s cubic-bezier(0.22, 1.35, 0.5, 1), opacity 0.28s ease;
    }
    .sq-stamp.sq-stamped { opacity: 0.92; transform: rotate(-8deg) scale(1); }

    .sq-letter-hint { font-size: 0.74rem; color: #cbd5f0; margin-bottom: 10px; opacity: 0; transition: opacity 0.7s ease; }
    .sq-letter-hint.sq-in { opacity: 0.9; }

    .sq-footer-note {
      padding: 12px 14px;
      border-radius: 15px;
      background: rgba(12, 20, 46, 0.88);
      border: 1.4px solid rgba(246, 206, 125, 0.4);
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.06rem;
      line-height: 1.4;
      color: #f3e8d2;
      margin-bottom: 11px;
      opacity: 0;
      transition: opacity 0.7s ease;
    }
    .sq-footer-note.sq-in { opacity: 1; }

    .sq-letter-actions { display: flex; flex-direction: column; gap: 7px; opacity: 0; transition: opacity 0.7s ease; }
    .sq-letter-actions.sq-in { opacity: 1; }
  `;
  document.head.appendChild(style);

  /* ===== 1. СПРЯТАННЫЙ СУГРОБ ВНИЗУ СТРАНИЦЫ ДОМИКА ===== */
  const snowSpot = document.createElement('div');
  snowSpot.id = 'sq-snow-spot';
  snowSpot.innerHTML = `
    <svg width="74" height="74" viewBox="0 0 120 120" fill="none" style="filter:drop-shadow(0 8px 16px rgba(0,0,0,.55))">
      <g transform="translate(50,12) rotate(12)">
        <rect width="46" height="30" rx="4" fill="#fff7e2" stroke="#c79545" stroke-width="2"/>
        <path d="M2 3 L23 18 L44 3" stroke="#c79545" stroke-width="2"/>
        <circle cx="23" cy="17" r="4.5" fill="#be123c"/>
      </g>
      <path d="M36 40 C44 30, 76 30, 84 40 L76 52 L44 52 Z" fill="#9f1239" stroke="#f6ce7d" stroke-width="2"/>
      <path d="M42 50 C18 62, 14 92, 26 106 C38 118, 82 118, 94 106 C106 92, 102 62, 78 50 Z" fill="#881337" stroke="#f6ce7d" stroke-width="2.5"/>
      <rect x="40" y="46" width="40" height="7" rx="3.5" fill="#f5c35b"/>
      <text x="50" y="90" fill="#fde68a" font-size="20">✦</text>
    </svg>
    <div class="sq-spot-title">❄️ Что-то красное светится в сугробе!</div>
    <div class="sq-spot-sub">Нажми, чтобы откопать мешок Деда Мороза</div>
  `;
  document.body.appendChild(snowSpot);

  /* ===== 2. КОРЕНЬ МОДАЛКИ ===== */
  const root = document.createElement('div');
  root.id = 'sq-root';
  root.innerHTML = `
    <button id="sq-compass" type="button">❄️ Мешок где-то внизу в сугробах ↓</button>
    <button id="sq-mini-mail" type="button">✉️ Письмо Лёши</button>

    <div class="sq-overlay" id="sq-modal" role="dialog" aria-modal="true">
      <canvas id="sq-bg-canvas"></canvas>
      <div class="sq-card">
        <div class="sq-topbar">
          <span class="sq-pill" id="sq-pill">❄️ Почта Деда Мороза</span>
          <button class="sq-close" id="sq-x" type="button" title="Закрыть">✕</button>
        </div>

        <!-- ШАГ 1: ДИАЛОГ С ДЕДОМ МОРОЗОМ -->
        <div class="sq-step sq-active" id="sq-step-1">
          <div class="sq-portrait">
            <img src="day8-ded.jpg" alt="Дед Мороз" onerror="this.style.display='none'" />
            <div class="sq-portrait-fade"></div>
            <span class="sq-speaker">🎅 Дед Мороз</span>
          </div>
          <div class="sq-dialog" id="sq-ded-say"></div>
          <button class="sq-btn sq-gold sq-hidden" id="sq-go-search" type="button">
            Пойти искать мешок в сугробах ↓ ❄️
          </button>
        </div>

        <!-- ШАГ 2: РАСКОПКИ СУГРОБА ПАЛЬЦЕМ + ВЫБОР -->
        <div class="sq-step" id="sq-step-2">
          <h2 class="sq-title">Откопай мешок из снега</h2>
          <p class="sq-sub" id="sq-dig-hint">Поводи пальцем по сугробу, чтобы расчистить снег вокруг мешка ❄️</p>

          <div class="sq-dig-stage">
            <div class="sq-sack-under">
              <svg width="180" height="180" viewBox="0 0 220 220" fill="none" style="filter:drop-shadow(0 12px 22px rgba(0,0,0,.55))">
                <defs>
                  <radialGradient id="sqSackG" cx="40%" cy="35%" r="70%">
                    <stop offset="0%" stop-color="#c81e45"/>
                    <stop offset="65%" stop-color="#881337"/>
                    <stop offset="100%" stop-color="#4c0519"/>
                  </radialGradient>
                </defs>
                <g transform="translate(86, 20) rotate(11)">
                  <rect width="84" height="56" rx="6" fill="#fff8e7" stroke="#c79545" stroke-width="2.5"/>
                  <path d="M2 4 L42 32 L82 4" stroke="#c79545" stroke-width="2" fill="none"/>
                  <circle cx="42" cy="30" r="8" fill="#be123c" stroke="#fde68a" stroke-width="1.5"/>
                </g>
                <path d="M72 68 C82 52, 138 52, 148 68 L138 86 L82 86 Z" fill="#9f1239" stroke="#f6ce7d" stroke-width="2"/>
                <path d="M80 84 C44 102, 34 152, 52 184 C68 206, 152 206, 168 184 C186 152, 176 102, 140 84 Z" fill="url(#sqSackG)" stroke="#f6ce7d" stroke-width="2.5"/>
                <rect x="76" y="78" width="68" height="10" rx="5" fill="#f5c35b"/>
                <text x="80" y="148" fill="#fde68a" font-size="22">✦</text>
                <text x="126" y="166" fill="#fde68a" font-size="16">★</text>
              </svg>
            </div>
            <canvas id="sq-dig-canvas"></canvas>
          </div>

          <div class="sq-bar-wrap" id="sq-dig-bar-wrap">
            <div class="sq-bar-fill" id="sq-dig-bar"></div>
          </div>

          <div id="sq-dilemma" class="sq-hidden">
            <div class="sq-dialog" id="sq-dilemma-txt" style="min-height:auto;font-size:1.06rem;">
              Мешок откопан! Но прямо сверху из него выпал один конверт — <b>«От кого: от Лёши · Кому: Дедушке Морозу»</b>. Что сделаешь?
            </div>
            <div id="sq-dilemma-btns">
              <button class="sq-btn" id="sq-give" type="button">🎅 Честно отдать Дедушке Морозу и не читать</button>
              <button class="sq-btn sq-danger" id="sq-peek" type="button">👀 Всё-таки взять конверт и тихонько прочитать</button>
            </div>
            <button class="sq-btn sq-gold sq-hidden" id="sq-after-wink" type="button">Взять конверт в руки ✨</button>
          </div>
        </div>

        <!-- ШАГ 3: МАКСИМАЛИСТСКИЙ УЮТНЫЙ 3D-КОНВЕРТ -->
        <div class="sq-step" id="sq-step-3">
          <div class="sq-whisper" id="sq-whisper">🤫 Тссс… Дедушка Мороз отвернулся</div>
          <h2 class="sq-title">Письмо на Северный полюс</h2>
          <p class="sq-sub" id="sq-env-hint"><b>Зажми и держи</b> сургучную печать, чтобы аккуратно её сломать</p>

          <div class="sq-env-arena">
            <div class="sq-env-stage" id="sq-env-stage">
              <div class="sq-env" id="sq-env">
                <!-- Листок ВНУТРИ кармана -->
                <div class="sq-pull-sheet" id="sq-pull-sheet">
                  <span class="sq-pull-pill">⬆️ Потяни письмо вверх</span>
                  <span class="sq-pull-preview">Дорогой Дедушка Мороз…</span>
                </div>

                <!-- Передний карман с боковыми и нижним сгибами -->
                <div class="sq-env-pocket"></div>
                <div class="sq-env-border"></div>

                <!-- Марка + штемпель + шпагат + адресация -->
                <div class="sq-stamp-box"><span>🎄</span><small>2026</small></div>
                <div class="sq-postmark"><span>Северный</span><span>★ Полюс ★</span><span>08.12</span></div>
                <div class="sq-twine-h"></div>

                <div class="sq-addr">
                  <div class="sq-addr-row"><span>От кого:</span><b>от Лёши</b></div>
                  <div class="sq-addr-row"><span>Кому:</span><b>Дедушке Морозу</b></div>
                </div>

                <!-- Верхний 3D-клапан -->
                <div class="sq-env-flap"></div>

                <!-- Органическая восковая печать -->
                <button class="sq-seal-btn" id="sq-seal-btn" type="button" title="Зажми печать">
                  <svg viewBox="0 0 100 100" width="78" height="78">
                    <defs>
                      <radialGradient id="waxG" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stop-color="#f43f5e"/>
                        <stop offset="48%" stop-color="#be123c"/>
                        <stop offset="85%" stop-color="#7f102c"/>
                        <stop offset="100%" stop-color="#4c0519"/>
                      </radialGradient>
                    </defs>
                    <path d="M50,6 C62,5 71,11 79,18 C88,26 94,35 93,48 C95,60 89,73 80,82 C70,91 58,95 45,93 C32,95 21,88 14,78 C6,68 5,55 8,43 C6,30 13,18 24,12 C33,7 41,7 50,6 Z" fill="url(#waxG)" stroke="#5c0820" stroke-width="1.5"/>
                    <circle cx="50" cy="50" r="30" fill="none" stroke="#fda4af" stroke-width="1.8" opacity="0.55"/>
                    <circle cx="50" cy="50" r="25" fill="none" stroke="#5c0820" stroke-width="1.5" opacity="0.45"/>
                    <path d="M50 32 L54.5 44 L67 45 L57.5 53 L60.5 65 L50 58.5 L39.5 65 L42.5 53 L33 45 L45.5 44 Z" fill="#fde68a" opacity="0.92"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div class="sq-bar-wrap" id="sq-seal-bar-wrap">
            <div class="sq-bar-fill" id="sq-seal-bar"></div>
          </div>
        </div>

        <!-- ШАГ 4: КРАСИВОЕ ТЕТРАДНОЕ ПИСЬМО С ПАДАЮЩИМИ СЛЁЗАМИ -->
        <div class="sq-step" id="sq-step-4">
          <div class="sq-candle-glow">
            <div class="sq-paper" id="sq-paper">
              <canvas id="sq-tears-canvas"></canvas>
              <p class="sq-line" id="sq-l1">Дорогой Дедушка Мороз!</p>
              <p class="sq-line sq-strong" id="sq-l2">Мне ничего в жизни не нужно,</p>
              <p class="sq-line sq-strong" id="sq-l3">но пусть она будет всегда рядом со <span class="sq-smudge-word" id="sq-smudge">мной…</span></p>
              <div class="sq-stamp" id="sq-stamp">★ ПРИНЯТО ★<br>К ИСПОЛНЕНИЮ</div>
              <div class="sq-sign" id="sq-sign">— Лёша ❤️</div>
            </div>
          </div>

          <div class="sq-letter-hint" id="sq-letter-hint">💧 Капли тихо падают на бумагу… (нажми на лист, чтобы оставить тёплую искру)</div>

          <div class="sq-footer-note" id="sq-footer-note">
            🎅 <b>Дед Мороз шепчет:</b> «Только сделай вид, что ничего не видела… а то Лёша покраснеет. Хотя, знаешь — напиши ему, он точно ждёт ✨»
          </div>

          <div class="sq-letter-actions" id="sq-letter-actions">
            <button class="sq-btn sq-gold" id="sq-copy-btn" type="button">💌 Скопировать ответ Лёше в Telegram</button>
            <button class="sq-btn" id="sq-done-btn" type="button" style="text-align:center;">Спрятать письмо и вернуться к домику 🎄</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  /* ===== ЭЛЕМЕНТЫ И СОСТОЯНИЕ ===== */
  const modal = document.getElementById('sq-modal');
  const pill = document.getElementById('sq-pill');
  const compass = document.getElementById('sq-compass');
  const miniMail = document.getElementById('sq-mini-mail');
  const steps = [1, 2, 3, 4].map(n => document.getElementById('sq-step-' + n));

  let typeTimer = null;
  let bgAnimId = null;
  let tearsAnimId = null;
  let sealTimer = null;

  function vib(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (_) {} }

  function showStep(n) {
    steps.forEach((el, i) => el.classList.toggle('sq-active', i + 1 === n));
    const labels = [
      '❄️ Почта Деда Мороза',
      '🧤 Сугроб у домика',
      '✉️ Секретный конверт',
      '💧 Письмо, которое ты нашла'
    ];
    pill.textContent = labels[n - 1] || labels[0];
    modal.classList.add('sq-open');
    modal.querySelector('.sq-card').scrollTop = 0;
    startBgSnow();
    if (n !== 4) stopTears();
  }

  function closeModal() {
    if (typeTimer) clearInterval(typeTimer);
    if (sealTimer) clearInterval(sealTimer);
    if (bgAnimId) cancelAnimationFrame(bgAnimId);
    stopTears();
    modal.classList.remove('sq-open');
  }

  document.getElementById('sq-x').onclick = closeModal;

  function typeText(el, text, cb) {
    if (typeTimer) clearInterval(typeTimer);
    el.textContent = '';
    let i = 0;
    typeTimer = setInterval(() => {
      i++;
      el.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(typeTimer);
        typeTimer = null;
        if (cb) cb();
      }
    }, 22);
  }

  function startBgSnow() {
    const c = document.getElementById('sq-bg-canvas');
    const ctx = c.getContext('2d');
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    const flakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.7,
      gold: Math.random() < 0.35,
      a: 0.3 + Math.random() * 0.6
    }));
    if (bgAnimId) cancelAnimationFrame(bgAnimId);
    function loop() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(f.y * 0.015) * 0.35;
        if (f.y > c.height + 6) { f.y = -6; f.x = Math.random() * c.width; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold ? `rgba(255,224,138,${f.a})` : `rgba(235,244,255,${f.a * 0.85})`;
        ctx.fill();
      }
      bgAnimId = requestAnimationFrame(loop);
    }
    loop();
  }

  /* ===== ШАГ 1 ===== */
  function startQuestIntro() {
    const btn = document.getElementById('sq-go-search');
    btn.classList.add('sq-hidden');
    showStep(1);
    typeText(
      document.getElementById('sq-ded-say'),
      '«Ой, привет, Вероничка! У меня беда — по дороге к твоему домику из саней в сугроб выпал мешок с письмами… Если найдёшь его внизу страницы в снегу — сразу отдай мне, но ни в коем случае не читай!»',
      () => btn.classList.remove('sq-hidden')
    );
  }

  document.getElementById('sq-go-search').onclick = () => {
    closeModal();
    snowSpot.classList.add('sq-show');
    compass.classList.add('sq-show');
  };
  compass.onclick = () => snowSpot.scrollIntoView({ behavior: 'smooth', block: 'center' });
  snowSpot.onclick = () => {
    compass.classList.remove('sq-show');
    showStep(2);
    requestAnimationFrame(initSnowDig);
  };

  /* ===== ШАГ 2: РАСКОПКИ СУГРОБА ===== */
  const digCanvas = document.getElementById('sq-dig-canvas');
  const digBar = document.getElementById('sq-dig-bar');
  const digBarWrap = document.getElementById('sq-dig-bar-wrap');
  const digHint = document.getElementById('sq-dig-hint');
  const dilemma = document.getElementById('sq-dilemma');
  let digDone = false, digging = false, digSteps = 0;

  function initSnowDig() {
    digDone = false;
    digSteps = 0;
    digCanvas.classList.remove('sq-done');
    digBar.style.width = '0%';
    digBarWrap.classList.remove('sq-hidden');
    dilemma.classList.add('sq-hidden');
    document.getElementById('sq-dilemma-btns').classList.remove('sq-hidden');
    document.getElementById('sq-after-wink').classList.add('sq-hidden');
    document.getElementById('sq-dilemma-txt').innerHTML =
      'Мешок откопан! Но прямо сверху из него выпал один конверт — <b>«От кого: от Лёши · Кому: Дедушке Морозу»</b>. Что сделаешь?';
    digHint.textContent = 'Поводи пальцем по сугробу, чтобы расчистить снег вокруг мешка ❄️';

    const r = digCanvas.getBoundingClientRect();
    const w = Math.max(260, Math.round(r.width || 350));
    const h = Math.max(200, Math.round(r.height || 235));
    digCanvas.width = w;
    digCanvas.height = h;
    const ctx = digCanvas.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#dbeafe');
    g.addColorStop(0.5, '#f1f5f9');
    g.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 24 + Math.random() * 42, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.fill();
    }
    ctx.fillStyle = '#334155';
    ctx.font = '800 14px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❄️ Потри пальцем, чтобы разгрести снег ❄️', w / 2, h / 2);
  }

  function scratch(e) {
    if (digDone) return;
    const r = digCanvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * digCanvas.width;
    const y = ((e.clientY - r.top) / r.height) * digCanvas.height;
    const ctx = digCanvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    const b = ctx.createRadialGradient(x, y, 5, x, y, 40);
    b.addColorStop(0, 'rgba(0,0,0,1)');
    b.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = b;
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.fill();

    digSteps++;
    if (digSteps % 4 === 0) {
      const data = ctx.getImageData(0, 0, digCanvas.width, digCanvas.height).data;
      let tr = 0;
      for (let i = 3; i < data.length; i += 32) if (data[i] < 120) tr++;
      const pct = Math.min(100, Math.round((tr / (data.length / 32)) * 225));
      digBar.style.width = pct + '%';
      if (pct >= 84) {
        digDone = true;
        digBar.style.width = '100%';
        digCanvas.classList.add('sq-done');
        vib(45);
        setTimeout(() => {
          digBarWrap.classList.add('sq-hidden');
          digHint.textContent = '✨ Мешок нашёлся!';
          dilemma.classList.remove('sq-hidden');
        }, 320);
      }
    }
  }

  digCanvas.addEventListener('pointerdown', e => {
    digging = true;
    try { digCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    scratch(e);
  });
  digCanvas.addEventListener('pointermove', e => { if (digging) scratch(e); });
  const stopDig = () => { digging = false; };
  digCanvas.addEventListener('pointerup', stopDig);
  digCanvas.addEventListener('pointercancel', stopDig);

  document.getElementById('sq-give').onclick = () => {
    document.getElementById('sq-dilemma-txt').innerHTML =
      '🎅 <b>Дед Мороз тихо подмигивает:</b> «Эх, добрая ты душа, Вероничка… Но открою секрет: мешок-то я нарочно обронил прямо у твоего домика, чтобы это письмо попало именно к тебе. Открой его — я Лёше ничего не скажу ✨»';
    document.getElementById('sq-dilemma-btns').classList.add('sq-hidden');
    document.getElementById('sq-after-wink').classList.remove('sq-hidden');
  };

  function openEnvelopeStep(whisper) {
    document.getElementById('sq-whisper').textContent = whisper;
    const env = document.getElementById('sq-env');
    env.classList.remove('sq-opened');
    sealPct = 0;
    pullDone = false;
    document.getElementById('sq-seal-bar').style.width = '0%';
    document.getElementById('sq-seal-bar-wrap').classList.remove('sq-hidden');
    document.getElementById('sq-env-hint').innerHTML = '<b>Зажми и держи</b> сургучную печать, чтобы аккуратно её сломать';
    document.getElementById('sq-pull-sheet').style.transform = '';
    showStep(3);
  }

  document.getElementById('sq-after-wink').onclick = () => openEnvelopeStep('🎅 С личного разрешения Деда Мороза');
  document.getElementById('sq-peek').onclick = () => openEnvelopeStep('🤫 Тссс… Дедушка Мороз как раз отвернулся');

  /* ===== ШАГ 3: ЗАЖАТЬ ПЕЧАТЬ + ИСКРЫ + ВЫТЯНУТЬ ПИСЬМО ===== */
  const envEl = document.getElementById('sq-env');
  const envStage = document.getElementById('sq-env-stage');
  const sealBtn = document.getElementById('sq-seal-btn');
  const sealBar = document.getElementById('sq-seal-bar');
  const sealBarWrap = document.getElementById('sq-seal-bar-wrap');
  const pullSheet = document.getElementById('sq-pull-sheet');
  let sealPct = 0;

  function spawnSealSparks() {
    for (let i = 0; i < 20; i++) {
      const sp = document.createElement('span');
      sp.className = 'sq-spark';
      sp.style.left = '50%';
      sp.style.top = '50%';
      envStage.appendChild(sp);
      const ang = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.3;
      const dist = 48 + Math.random() * 72;
      sp.animate([
        { transform: 'translate(-50%, -50%) scale(1.3)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(0.1)`, opacity: 0 }
      ], { duration: 720, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      setTimeout(() => sp.remove(), 750);
    }
  }

  function startHoldSeal(e) {
    if (envEl.classList.contains('sq-opened')) return;
    e.preventDefault();
    sealBtn.classList.add('sq-holding');
    if (sealTimer) clearInterval(sealTimer);
    sealTimer = setInterval(() => {
      sealPct = Math.min(100, sealPct + 6.5);
      sealBar.style.width = sealPct + '%';
      if (sealPct >= 100) {
        clearInterval(sealTimer);
        sealTimer = null;
        sealBtn.classList.remove('sq-holding');
        vib([40, 30, 70]);
        spawnSealSparks();
        envEl.classList.add('sq-opened');
        sealBarWrap.classList.add('sq-hidden');
        document.getElementById('sq-env-hint').innerHTML = '✨ Печать сломана! Теперь <b>потяни листок вверх</b> (или нажми на него)';
      }
    }, 52);
  }
  function stopHoldSeal() {
    sealBtn.classList.remove('sq-holding');
    if (sealTimer) { clearInterval(sealTimer); sealTimer = null; }
  }
  sealBtn.addEventListener('pointerdown', startHoldSeal);
  sealBtn.addEventListener('pointerup', stopHoldSeal);
  sealBtn.addEventListener('pointercancel', stopHoldSeal);
  sealBtn.addEventListener('pointerleave', stopHoldSeal);

  let pullStartY = null, pullDone = false;
  pullSheet.addEventListener('pointerdown', e => {
    if (!envEl.classList.contains('sq-opened') || pullDone) return;
    pullStartY = e.clientY;
    try { pullSheet.setPointerCapture(e.pointerId); } catch (_) {}
  });
  pullSheet.addEventListener('pointermove', e => {
    if (pullStartY === null || pullDone) return;
    const dy = e.clientY - pullStartY;
    if (dy < 0) {
      const lift = Math.max(-138, -68 + dy);
      pullSheet.style.transition = 'none';
      pullSheet.style.transform = `translateY(${lift}px)`;
      if (dy < -42) {
        pullDone = true;
        pullStartY = null;
        vib(40);
        openLetterStep();
      }
    }
  });
  pullSheet.addEventListener('pointerup', e => {
    if (pullStartY !== null && !pullDone) {
      if (Math.abs(e.clientY - pullStartY) < 12) {
        pullDone = true;
        vib(35);
        openLetterStep();
      } else {
        pullSheet.style.transition = 'transform 0.35s ease';
        pullSheet.style.transform = 'translateY(-68px)';
      }
    }
    pullStartY = null;
  });

  /* ===== ШАГ 4: ЖИВОЕ ПИСЬМО СО СЛЁЗАМИ ===== */
  const paperEl = document.getElementById('sq-paper');
  const tearsCanvas = document.getElementById('sq-tears-canvas');
  let fallingDrops = [], ripples = [], wetSpots = [], dropSpawner = null;

  function stopTears() {
    if (tearsAnimId) { cancelAnimationFrame(tearsAnimId); tearsAnimId = null; }
    if (dropSpawner) { clearInterval(dropSpawner); dropSpawner = null; }
  }

  function startTearsOnPaper() {
    stopTears();
    const r = paperEl.getBoundingClientRect();
    const w = Math.max(260, Math.round(r.width || 360));
    const h = Math.max(220, Math.round(r.height || 260));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    tearsCanvas.width = w * dpr;
    tearsCanvas.height = h * dpr;
    const ctx = tearsCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fallingDrops = [];
    ripples = [];
    wetSpots = [];

    function spawnTear(tx, ty) {
      fallingDrops.push({
        x: tx != null ? tx : (w * 0.25 + Math.random() * w * 0.62),
        y: -14,
        targetY: ty != null ? ty : (h * 0.35 + Math.random() * h * 0.42),
        vy: 3.2 + Math.random() * 1.4,
        r: 3.4 + Math.random() * 1.3
      });
    }

    setTimeout(() => spawnTear(w * 0.68, h * 0.62), 1850);
    setTimeout(() => spawnTear(w * 0.42, h * 0.48), 3200);
    dropSpawner = setInterval(() => spawnTear(), 2600);

    function frame() {
      ctx.clearRect(0, 0, w, h);

      for (const s of wetSpots) {
        if (s.r < s.maxR) s.r += 0.14;
        const grad = ctx.createRadialGradient(s.x, s.y, s.r * 0.15, s.x, s.y, s.r);
        grad.addColorStop(0, `rgba(65, 108, 192, ${s.alpha * 0.42})`);
        grad.addColorStop(0.65, `rgba(110, 150, 215, ${s.alpha * 0.22})`);
        grad.addColorStop(1, 'rgba(110, 150, 215, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.9;
        rp.a *= 0.94;
        ctx.strokeStyle = `rgba(92, 142, 224, ${rp.a})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        if (rp.a < 0.03) ripples.splice(i, 1);
      }

      for (let i = fallingDrops.length - 1; i >= 0; i--) {
        const d = fallingDrops[i];
        d.vy += 0.16;
        d.y += d.vy;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(d.x, d.y - d.r * 2.2);
        ctx.bezierCurveTo(d.x + d.r * 1.4, d.y - d.r * 0.4, d.x + d.r * 1.2, d.y + d.r * 1.2, d.x, d.y + d.r * 1.2);
        ctx.bezierCurveTo(d.x - d.r * 1.2, d.y + d.r * 1.2, d.x - d.r * 1.4, d.y - d.r * 0.4, d.x, d.y - d.r * 2.2);
        const dg = ctx.createRadialGradient(d.x - 1, d.y - 1, 0.5, d.x, d.y, d.r * 1.8);
        dg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        dg.addColorStop(0.55, 'rgba(173, 216, 255, 0.72)');
        dg.addColorStop(1, 'rgba(92, 148, 228, 0.45)');
        ctx.fillStyle = dg;
        ctx.fill();
        ctx.restore();

        if (d.y >= d.targetY) {
          ripples.push({ x: d.x, y: d.targetY, r: 2, a: 0.72 });
          wetSpots.push({ x: d.x, y: d.targetY, r: 4, maxR: 13 + Math.random() * 11, alpha: 0.55 });
          if (wetSpots.length > 9) wetSpots.shift();
          fallingDrops.splice(i, 1);
        }
      }

      tearsAnimId = requestAnimationFrame(frame);
    }
    tearsAnimId = requestAnimationFrame(frame);
  }

  paperEl.addEventListener('click', e => {
    const r = paperEl.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const h = document.createElement('span');
    h.textContent = Math.random() < 0.5 ? '✨' : '💛';
    h.style.cssText = `position:absolute;left:${x}px;top:${y}px;z-index:6;pointer-events:none;font-size:1.15rem;transform:translate(-50%,-50%);`;
    paperEl.appendChild(h);
    h.animate([
      { opacity: 1, transform: 'translate(-50%, -50%) scale(0.7)' },
      { opacity: 0, transform: 'translate(-50%, -95%) scale(1.35)' }
    ], { duration: 850, easing: 'ease-out' });
    setTimeout(() => h.remove(), 860);
  });

  function openLetterStep() {
    pullDone = false;
    sealPct = 0;
    ['sq-l1', 'sq-l2', 'sq-l3', 'sq-sign', 'sq-letter-hint', 'sq-footer-note', 'sq-letter-actions'].forEach(id => {
      document.getElementById(id).classList.remove('sq-in');
    });
    document.getElementById('sq-smudge').classList.remove('sq-wet');
    document.getElementById('sq-stamp').classList.remove('sq-stamped');

    showStep(4);
    requestAnimationFrame(startTearsOnPaper);

    setTimeout(() => document.getElementById('sq-l1').classList.add('sq-in'), 300);
    setTimeout(() => document.getElementById('sq-l2').classList.add('sq-in'), 1100);
    setTimeout(() => {
      document.getElementById('sq-l3').classList.add('sq-in');
      setTimeout(() => document.getElementById('sq-smudge').classList.add('sq-wet'), 650);
    }, 1950);
    setTimeout(() => document.getElementById('sq-sign').classList.add('sq-in'), 2850);
    setTimeout(() => {
      document.getElementById('sq-stamp').classList.add('sq-stamped');
      vib([30, 30, 50]);
    }, 3550);
    setTimeout(() => {
      document.getElementById('sq-letter-hint').classList.add('sq-in');
      document.getElementById('sq-footer-note').classList.add('sq-in');
      document.getElementById('sq-letter-actions').classList.add('sq-in');
    }, 4100);
  }

  document.getElementById('sq-copy-btn').onclick = () => {
    const btn = document.getElementById('sq-copy-btn');
    const msg = 'Я откопала в сугробе потерянный мешок Деда Мороза… и всё-таки прочитала твоё письмо. Сижу и улыбаюсь сквозь слёзы ❤️';
    const ok = () => {
      vib(35);
      btn.textContent = '✅ Скопировано! Отправляй Лёше ❤️';
      setTimeout(() => { btn.textContent = '💌 Скопировать ответ Лёше в Telegram'; }, 2600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(ok).catch(() => prompt('Скопируй для Лёши:', msg));
    } else {
      prompt('Скопируй для Лёши:', msg);
    }
  };

  document.getElementById('sq-done-btn').onclick = () => {
    localStorage.setItem('sq_done_v3', '1');
    snowSpot.classList.remove('sq-show');
    compass.classList.remove('sq-show');
    miniMail.classList.add('sq-show');
    closeModal();
  };

  miniMail.onclick = () => openLetterStep();

  if (localStorage.getItem('sq_done_v3')) {
    miniMail.classList.add('sq-show');
  } else {
    setTimeout(startQuestIntro, 1400);
  }
})();
