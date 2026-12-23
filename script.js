/* ==========================================================================
   Invitación de Boda — Interactividad y Animaciones
   ========================================================================== */

(() => {
  const WEDDING_DATE_ISO = "2027-09-18T17:00:00-06:00";
  const WEDDING_TITLE = "Boda de Camila & Mateo";
  const WEDDING_LOCATION = "Quinta Los Cipreses, Valle de Bravo, Estado de México";
  const BANK_CLABE = "000123456789012345";

  const cinemaIntro = document.getElementById("cinema-intro");
  const envelopeEl = document.getElementById("envelope");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const introSkipBtn = document.getElementById("intro-skip-btn");
  const replayBtn = document.getElementById("replay-envelope-btn");
  const musicBtn = document.getElementById("music-toggle-btn");
  const toastEl = document.getElementById("toast");

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Secuencia Cinematográfica Continua:
     Acto 1: Sobre con sello de cera (espera toque del usuario)
     Acto 2: Se abre el sobre -> Cisnes que se unen + reja dorada + iglesia
     Acto 3: Las glicinas se apartan + la reja dorada se abre en 3D + zoom hacia la iglesia
     Cierre: Fundido cinematográfico directo a toda la información del evento
     ------------------------------------------------------------------------ */
  let actTimers = [];

  function clearActTimers() {
    actTimers.forEach((t) => clearTimeout(t));
    actTimers = [];
  }

  function startCinemaSequence() {
    if (!cinemaIntro || cinemaIntro.classList.contains("is-act-2")) return;
    clearActTimers();
    const sceneEnvelope = document.getElementById("scene-envelope");
    const sceneGarden = document.getElementById("scene-garden");
    if (sceneEnvelope) sceneEnvelope.setAttribute("aria-hidden", "true");
    if (sceneGarden) sceneGarden.setAttribute("aria-hidden", "false");
    cinemaIntro.classList.add("is-act-2");
    burstPetals(18);

    // Acto 3: las glicinas se apartan, la reja dorada se abre en 3D y aparecen los novios frente a la iglesia
    actTimers.push(
      setTimeout(() => {
        cinemaIntro.classList.add("is-act-3");
      }, 4600)
    );

    // Fundido automático suave directo a toda la información del evento
    actTimers.push(
      setTimeout(() => {
        finishIntro();
      }, 8400)
    );
  }

  function finishIntro() {
    clearActTimers();
    if (cinemaIntro) cinemaIntro.classList.add("is-hidden");
    document.body.classList.remove("envelope-locked");
    triggerInitialReveals();
    burstPetals(20);
  }

  function replayCinemaIntro() {
    clearActTimers();
    window.scrollTo({ top: 0, behavior: "smooth" });
    const sceneEnvelope = document.getElementById("scene-envelope");
    const sceneGarden = document.getElementById("scene-garden");
    if (sceneEnvelope) sceneEnvelope.setAttribute("aria-hidden", "false");
    if (sceneGarden) sceneGarden.setAttribute("aria-hidden", "true");
    if (cinemaIntro) {
      cinemaIntro.classList.remove("is-hidden", "is-act-2", "is-act-3");
    }
    document.body.classList.add("envelope-locked");
  }

  if (waxSealBtn) waxSealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startCinemaSequence();
  });
  if (envelopeEl) envelopeEl.addEventListener("click", startCinemaSequence);
  if (introSkipBtn) introSkipBtn.addEventListener("click", finishIntro);
  if (replayBtn) replayBtn.addEventListener("click", replayCinemaIntro);

  /* ------------------------------------------------------------------------
     Reveal suave al hacer scroll
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  function triggerInitialReveals() {
    revealEls.forEach((el) => observer.observe(el));
  }

  // Fallback por si el usuario ya cerró el sobre
  setTimeout(triggerInitialReveals, 300);

  /* ------------------------------------------------------------------------
     Cuenta Regresiva en Vivo
     ------------------------------------------------------------------------ */
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  const targetTime = new Date(WEDDING_DATE_ISO).getTime();

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;
    if (diff <= 0) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "00";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     Descargar archivo .ics (Agregar al calendario)
     ------------------------------------------------------------------------ */
  const calendarBtn = document.getElementById("add-calendar-btn");
  if (calendarBtn) {
    calendarBtn.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Invitacion de Boda//ES",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "DTSTART:20270918T230000Z",
        "DTEND:20270919T060000Z",
        `SUMMARY:${WEDDING_TITLE}`,
        `LOCATION:${WEDDING_LOCATION}`,
        "DESCRIPTION:¡Nos emociona mucho compartir este día contigo!",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "boda-camila-y-mateo.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Evento guardado para tu calendario");
    });
  }

  /* ------------------------------------------------------------------------
     Botones de Copiar Dirección y CLABE
     ------------------------------------------------------------------------ */
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      showToast(successMsg);
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.getAttribute("data-copy");
      const msg = btn.getAttribute("data-copy-msg") || "Copiado al portapapeles";
      copyText(text, msg);
    });
  });

  const copyClabeBtn = document.getElementById("copy-clabe-btn");
  if (copyClabeBtn) {
    copyClabeBtn.addEventListener("click", () => {
      copyText(BANK_CLABE, "CLABE copiada al portapapeles");
    });
  }

  /* ------------------------------------------------------------------------
     Paleta interactiva de Código de Vestimenta
     ------------------------------------------------------------------------ */
  const swatchCaption = document.getElementById("swatch-caption");
  const swatches = document.querySelectorAll(".swatch");
  swatches.forEach((sw) => {
    sw.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("is-active"));
      sw.classList.add("is-active");
      if (swatchCaption) {
        swatchCaption.textContent = sw.getAttribute("data-label") || "";
      }
    });
  });

  /* ------------------------------------------------------------------------
     Formulario RSVP con persistencia en localStorage
     ------------------------------------------------------------------------ */
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpSuccess = document.getElementById("rsvp-success");
  const rsvpSuccessTitle = document.getElementById("rsvp-success-title");
  const rsvpSuccessMsg = document.getElementById("rsvp-success-msg");
  const rsvpResetBtn = document.getElementById("rsvp-reset-btn");
  const guestsGroup = document.getElementById("guests-group");
  const radioPills = document.querySelectorAll(".radio-pill");

  radioPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      radioPills.forEach((p) => p.classList.remove("is-selected"));
      pill.classList.add("is-selected");
      const input = pill.querySelector("input");
      if (input) {
        input.checked = true;
        if (guestsGroup) {
          guestsGroup.style.display = input.value === "yes" ? "block" : "none";
        }
      }
    });
  });

  function renderRsvpConfirmed(data) {
    if (!rsvpForm || !rsvpSuccess) return;
    rsvpForm.hidden = true;
    rsvpSuccess.hidden = false;
    if (data.attending === "yes") {
      rsvpSuccessTitle.textContent = "¡Qué alegría contar contigo!";
      rsvpSuccessMsg.textContent = `Gracias, ${data.name}. Hemos registrado tu confirmación para ${data.guests} ${Number(data.guests) === 1 ? "persona" : "personas"}. ¡Te esperamos en Valle de Bravo!`;
    } else {
      rsvpSuccessTitle.textContent = "Gracias por avisarnos";
      rsvpSuccessMsg.textContent = `Lamentamos mucho que no puedas acompañarnos, ${data.name}. Estarás presente en nuestros corazones.`;
    }
  }

  try {
    const saved = localStorage.getItem("boda_rsvp_demo_cm");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.name) {
        renderRsvpConfirmed(parsed);
      }
    }
  } catch {
    // ignorar si localStorage está bloqueado
  }

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rsvp-name").value.trim();
      const contact = document.getElementById("rsvp-contact").value.trim();
      const attending = (rsvpForm.querySelector('input[name="attending"]:checked') || {}).value || "yes";
      const guests = document.getElementById("rsvp-guests").value;
      const dietary = document.getElementById("rsvp-dietary").value.trim();
      const message = document.getElementById("rsvp-message").value.trim();

      if (!name) {
        showToast("Por favor escribe tu nombre completo");
        return;
      }

      const payload = { name, contact, attending, guests, dietary, message, savedAt: new Date().toISOString() };
      try {
        localStorage.setItem("boda_rsvp_demo_cm", JSON.stringify(payload));
      } catch {
        // continuar sin persistencia
      }

      renderRsvpConfirmed(payload);
      if (attending === "yes") {
        burstPetals(38);
      }
      showToast("Confirmación guardada con cariño");
    });
  }

  if (rsvpResetBtn) {
    rsvpResetBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem("boda_rsvp_demo_cm");
      } catch {
        // ignorar
      }
      rsvpSuccess.hidden = true;
      rsvpForm.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     Música Ambiental de Caja Musical / Arpa (Web Audio API — 100% offline)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let musicTimer = null;
  let isPlaying = false;
  let noteStep = 0;

  // Acordes suaves en Fa Mayor / Re menor estilo romántico
  const melody = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    293.66, 349.23, 440.0, 587.33, 440.0, 349.23,
    233.08, 293.66, 349.23, 523.25, 349.23, 293.66,
    261.63, 329.63, 392.0, 523.25, 392.0, 329.63
  ];

  function playSoftNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 2.0);
  }

  function toggleMusic() {
    if (!isPlaying) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        showToast("Tu navegador no soporta audio sintetizado");
        return;
      }
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();
      isPlaying = true;
      musicBtn.classList.add("is-playing");
      musicBtn.querySelector("span").textContent = "Pausar";
      playSoftNote(melody[noteStep % melody.length]);
      noteStep++;
      musicTimer = setInterval(() => {
        playSoftNote(melody[noteStep % melody.length]);
        noteStep++;
      }, 680);
      showToast("Melodía suave activada");
    } else {
      isPlaying = false;
      clearInterval(musicTimer);
      musicBtn.classList.remove("is-playing");
      musicBtn.querySelector("span").textContent = "Música";
    }
  }

  if (musicBtn) musicBtn.addEventListener("click", toggleMusic);

  /* ------------------------------------------------------------------------
     Pétalos delicados flotando en canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let petals = [];
  const petalColors = [
    "rgba(217, 167, 176, 0.42)",
    "rgba(196, 181, 219, 0.36)",
    "rgba(167, 188, 162, 0.32)",
    "rgba(244, 232, 214, 0.55)"
  ];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetal(startY = -20) {
    return {
      x: Math.random() * (canvas ? canvas.width : window.innerWidth),
      y: startY,
      rx: 4 + Math.random() * 5.5,
      ry: 2.2 + Math.random() * 3.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      vx: -0.3 + Math.random() * 0.6,
      vy: 0.42 + Math.random() * 0.65,
      sway: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)]
    };
  }

  function burstPetals(count) {
    if (!canvas) return;
    for (let i = 0; i < count; i++) {
      const p = createPetal(canvas.height * 0.25 + (Math.random() - 0.5) * 140);
      p.x = canvas.width * 0.5 + (Math.random() - 0.5) * 260;
      p.vx = (Math.random() - 0.5) * 2.8;
      p.vy = -1.8 + Math.random() * 2.4;
      p.burst = true;
      petals.push(p);
    }
  }

  if (canvas && ctx && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    for (let i = 0; i < 16; i++) {
      petals.push(createPetal(Math.random() * window.innerHeight));
    }

    function animatePetals() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((p, idx) => {
        p.sway += 0.015;
        p.angle += p.spin;
        if (p.burst) {
          p.vy += 0.04;
          p.vx *= 0.99;
        }
        p.x += p.vx + Math.sin(p.sway) * 0.35;
        p.y += p.vy;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.y > canvas.height + 30 || p.x < -40 || p.x > canvas.width + 40) {
          if (p.burst && petals.length > 18) {
            petals.splice(idx, 1);
          } else {
            Object.assign(p, createPetal(-20));
          }
        }
      });

      requestAnimationFrame(animatePetals);
    }

    requestAnimationFrame(animatePetals);
  }
})();
