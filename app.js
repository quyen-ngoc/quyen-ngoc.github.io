(function () {
  const cfg = window.WEDDING_CONFIG || {};

  // 0. Elegant Wedding Preloader (Khi mới vào trang)
  (function initPreloader() {
    const loader = document.createElement("div");
    loader.id = "wedding-preloader";
    loader.style.cssText =
      "position:fixed;inset:0;z-index:999999;background:#f7f3eb;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transition:opacity 0.5s ease,visibility 0.5s ease;";
    loader.innerHTML = `
      <div style="width:42px;height:42px;border:3px solid rgba(93,4,30,0.18);border-top-color:#5d041e;border-radius:50%;animation:wlSpin 0.85s linear infinite;"></div>
      <div style="font-family:serif;font-size:15px;color:#5d041e;letter-spacing:1.5px;">Đang mở thiệp...</div>
      <style>@keyframes wlSpin{to{transform:rotate(360deg)}}</style>
    `;
    document.documentElement.appendChild(loader);

    const hide = () => {
      loader.style.opacity = "0";
      loader.style.visibility = "hidden";
      setTimeout(() => loader.remove(), 550);
    };
    if (document.readyState === "complete") {
      setTimeout(hide, 350);
    } else {
      window.addEventListener("load", () => setTimeout(hide, 350), { once: true });
      setTimeout(hide, 2500);
    }
  })();

  // Toast notification helper
  function showToast(msg) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText =
      "position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#5d041e;color:#fff;padding:10px 20px;border-radius:999px;font-size:14px;z-index:999999;box-shadow:0 6px 20px rgba(0,0,0,0.22);opacity:0;transition:opacity 0.25s ease;";
    document.body.appendChild(t);
    requestAnimationFrame(() => (t.style.opacity = "1"));
    setTimeout(() => {
      t.style.opacity = "0";
      setTimeout(() => t.remove(), 300);
    }, 2800);
  }

  // 1. Update page title
  if (cfg.meta && cfg.meta.title) {
    document.title = cfg.meta.title;
  }

  // 2. Parse guest name from URL params
  function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    const keys = (cfg.guest && cfg.guest.paramKeys) || ["name", "guest", "khach", "to"];
    for (const k of keys) {
      const val = params.get(k);
      if (val && val.trim()) return val.trim();
    }
    return (cfg.guest && cfg.guest.defaultName) || "";
  }

  const guestName = getGuestName();

  // 3. Apply guest name to RSVP input and any [data-guest-name] elements
  document.addEventListener("DOMContentLoaded", () => {
    if (guestName) {
      const rsvpNameInput = document.getElementById("rsvp-name");
      if (rsvpNameInput && !rsvpNameInput.value) {
        rsvpNameInput.value = guestName;
      }
      document.querySelectorAll("[data-guest-name]").forEach((el) => {
        el.textContent = guestName;
      });
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.includes("Bạn & người thương")) {
          node.nodeValue = node.nodeValue.replace(/Bạn & người thương/g, guestName);
        }
      }
    }

    initAnimations();
    initCarousel();
    const hasCover = !!document.querySelector(".slr-ui-open-button");
    if (!hasCover) {
      syncViewportClass();
      window.dispatchEvent(new Event("resize"));
      initAutoScroll();
    }
    initOpenButton();
    initCountdown();
    initMapLink();
    initAudio();
    initRsvpForm();
    initToolbarAndWishesModal();
  });

  // 3b. Restore scroll/entrance animations from data-transition-key
  function initAnimations() {
    const els = document.querySelectorAll("[data-transition-key]");
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const key = el.getAttribute("data-transition-key") || "";
          const parts = key.split("-");
          if (parts.length >= 4) {
            const animName = parts[1];
            const duration = parseFloat(parts[2]) || 1;
            const delay = parseFloat(parts[3]) || 0;
            const loop = parts[4] === "true";
            el.style.animationName = animName;
            el.style.animationDuration = `${duration}s`;
            el.style.animationDelay = `${delay}s`;
            el.style.animationTimingFunction = "ease";
            el.style.animationFillMode = "both";
            el.style.animationIterationCount = loop ? "infinite" : "1";
          }
          el.style.opacity = "1";
          observer.unobserve(el);
        });
      },
      { threshold: 0.05 }
    );

    els.forEach((el) => {
      observer.observe(el);
    });
  }

  // 3a2. Photo Carousel (.carousel-component) - exact horizontal slide like original (aniSwitchIn / aniSwitchOut)
  function initCarousel() {
    document.querySelectorAll(".carousel-component").forEach((carousel) => {
      const container = carousel.querySelector(".relative.h-full.w-full");
      if (!container) return;
      const slides = Array.from(container.children).filter((el) => el.querySelector("img"));
      if (slides.length <= 1) return;

      let idx = 0;
      let timer = null;

      // Initialize: only slide 0 visible at translateZ(0)
      slides.forEach((s, i) => {
        s.style.animation = "none";
        s.style.willChange = "transform, opacity";
        if (i === 0) {
          s.style.opacity = "1";
          s.style.transform = "translate3d(0, 0, 0)";
          s.style.zIndex = "2";
          s.style.pointerEvents = "auto";
        } else {
          s.style.opacity = "0";
          s.style.transform = "translate3d(100%, 0, 0)";
          s.style.zIndex = "1";
          s.style.pointerEvents = "none";
        }
      });

      const goTo = (nextIdx, dir = 1) => {
        const target = (nextIdx + slides.length) % slides.length;
        if (target === idx) return;

        const outSlide = slides[idx];
        const inSlide = slides[target];

        outSlide.style.zIndex = "1";
        outSlide.style.pointerEvents = "none";
        outSlide.style.opacity = "1";
        outSlide.style.transition = "none";
        outSlide.style.transform = "translate3d(0, 0, 0)";

        inSlide.style.zIndex = "2";
        inSlide.style.pointerEvents = "auto";
        inSlide.style.opacity = "1";
        inSlide.style.transition = "none";
        inSlide.style.transform = dir > 0 ? "translate3d(100%, 0, 0)" : "translate3d(-100%, 0, 0)";

        // Force reflow so transition always plays cleanly
        void inSlide.offsetWidth;

        const dur = "0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
        outSlide.style.transition = `transform ${dur}`;
        inSlide.style.transition = `transform ${dur}`;
        outSlide.style.transform = dir > 0 ? "translate3d(-100%, 0, 0)" : "translate3d(100%, 0, 0)";
        inSlide.style.transform = "translate3d(0, 0, 0)";

        idx = target;
      };

      const startAuto = () => {
        clearInterval(timer);
        timer = setInterval(() => goTo(idx + 1, 1), 3500);
      };
      startAuto();

      // Click left/right or swipe support
      carousel.addEventListener("click", (e) => {
        const rect = carousel.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        goTo(relX < 0.4 ? idx - 1 : idx + 1, relX < 0.4 ? -1 : 1);
        startAuto();
      });
    });
  }

  // 3b1. Scale 500px canvas cleanly using CSS zoom (fixes mobile white gap + footer GPU slice bug!)
  function syncViewportClass() {
    const zenView = document.getElementById("zen-app-view");
    const root = document.getElementById("page-root-container");
    if (!zenView) return;

    function update() {
      const vw = window.innerWidth;
      const isMobile = vw < 768;
      zenView.classList.toggle("mobile", isMobile);
      zenView.classList.toggle("desktop", !isMobile);

      const baseWidth = 500;
      if (vw < baseWidth && root) {
        const scale = vw / baseWidth;
        // Apply zoom to #page-root-container so BOTH visual & layout height scale cleanly
        root.style.setProperty("zoom", String(scale));
        root.style.removeProperty("transform");
        zenView.style.setProperty("width", "100%", "important");
        zenView.style.setProperty("max-width", "100vw", "important");
        zenView.style.setProperty("height", "auto", "important");
        zenView.style.setProperty("min-height", "0", "important");
        zenView.style.setProperty("overflow", "visible", "important");
        document.body.style.height = "";
        document.body.style.backgroundColor = "#f7f3eb";
      } else {
        if (root) {
          root.style.removeProperty("zoom");
          root.style.removeProperty("transform");
        }
        zenView.style.removeProperty("width");
        zenView.style.removeProperty("max-width");
        zenView.style.removeProperty("min-height");
        document.body.style.height = "";
        document.body.style.backgroundColor = "";
      }
    }
    update();
    window.addEventListener("resize", update);
  }

  // 3b2. Celebratory firework / sparkle burst on open button click
  function spawnFireworkBurst(originX, originY) {
    const colors = ["#d4af37", "#f5d78e", "#ff4d6d", "#c9184a", "#fff5e4", "#ffb3c1", "#ffd166"];
    const count = 42;
    const container = document.createElement("div");
    container.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:999998;overflow:hidden;";
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 70 + Math.random() * 190;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 40 * Math.random();
      const size = 5 + Math.random() * 7;
      const isHeart = i % 5 === 0;
      const color = colors[i % colors.length];
      const dur = 0.85 + Math.random() * 0.65;

      if (isHeart) {
        p.textContent = "❤";
        p.style.cssText = `position:fixed;left:${originX}px;top:${originY}px;font-size:${size + 6}px;color:${color};line-height:1;transform:translate(-50%,-50%) scale(0.4);opacity:1;transition:transform ${dur}s cubic-bezier(0.16,1,0.3,1),opacity ${dur}s ease;`;
      } else {
        p.style.cssText = `position:fixed;left:${originX}px;top:${originY}px;width:${size}px;height:${size}px;background:${color};border-radius:${i % 2 === 0 ? "50%" : "2px"};box-shadow:0 0 8px ${color};transform:translate(-50%,-50%) scale(1);opacity:1;transition:transform ${dur}s cubic-bezier(0.16,1,0.3,1),opacity ${dur}s ease;`;
      }
      container.appendChild(p);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const rot = Math.round((Math.random() - 0.5) * 360);
          p.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 60}px)) rotate(${rot}deg) scale(${isHeart ? 1.1 : 0.2})`;
          p.style.opacity = "0";
        });
      });
    }

    // Secondary center ring flash
    const ring = document.createElement("div");
    ring.style.cssText = `position:fixed;left:${originX}px;top:${originY}px;width:24px;height:24px;border:3px solid #f5d78e;border-radius:50%;transform:translate(-50%,-50%) scale(0.5);opacity:0.95;transition:transform 0.65s ease-out,opacity 0.65s ease-out;`;
    container.appendChild(ring);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ring.style.transform = "translate(-50%,-50%) scale(7)";
        ring.style.opacity = "0";
      });
    });

    setTimeout(() => container.remove(), 1700);
  }

  // 3b3. Handle "Mở thiệp" button with seal-break + firework burst + envelope-away + one-time 2s auto-scroll
  function initOpenButton() {
    const btn = document.querySelector(".slr-ui-open-button");
    if (!btn) return;

    let opened = false;
    let autoScrollScheduled = false;

    const handleOpen = (e) => {
      if (opened) return;
      opened = true;
      btn.disabled = true;

      // 0. Firework burst from button center
      const rect = btn.getBoundingClientRect();
      const bx = e.clientX || rect.left + rect.width / 2;
      const by = e.clientY || rect.top + rect.height / 2;
      spawnFireworkBurst(bx, by);
      // Second delayed pop slightly higher for extra sparkle
      setTimeout(() => spawnFireworkBurst(window.innerWidth * 0.35, window.innerHeight * 0.38), 220);
      setTimeout(() => spawnFireworkBurst(window.innerWidth * 0.65, window.innerHeight * 0.32), 360);

      // 1. Trigger seal-break effect if present
      const seal = document.querySelector(".slr-ui-seal, [class*='seal']");
      if (seal) {
        seal.style.animation = "slr-ui-seal-break 0.45s ease forwards";
      }

      // 2. Find full-screen cover overlay (.slr-root)
      const overlay =
        btn.closest(".slr-root, .slr-root--embedded") ||
        btn.closest('[class*="slr-"]') ||
        btn.parentElement;

      // 3. Play envelope-away animation
      if (overlay) {
        const card = overlay.querySelector(".slr-ui-card, .slr-ui-panel, [class*='card']") || overlay.firstElementChild;
        if (card && card !== overlay) {
          card.style.transition = "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease";
          card.style.transform = "translateY(-12px) scale(0.96)";
          card.style.opacity = "0";
        }
        setTimeout(() => {
          overlay.style.transition = "transform 0.9s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.8s ease";
          overlay.style.transform = "translateY(-110vh) rotate(-2deg)";
          overlay.style.opacity = "0";
          overlay.style.pointerEvents = "none";
          setTimeout(() => {
            overlay.style.display = "none";
          }, 950);
        }, 180);
      }

      // 4. Unlock scrolling & remove inline touch-action: none on wrapper
      document.documentElement.style.setProperty("height", "auto", "important");
      document.documentElement.style.setProperty("overflow", "visible", "important");
      document.documentElement.style.setProperty("scroll-behavior", "auto", "important");
      document.body.style.setProperty("height", "auto", "important");
      document.body.style.setProperty("overflow", "visible", "important");
      const rootEl = document.getElementById("page-root-container");
      if (rootEl && rootEl.parentElement) {
        rootEl.parentElement.classList.remove("overflow-x-hidden", "h-full", "custom-scrollbar");
        rootEl.parentElement.style.setProperty("overflow", "visible", "important");
        rootEl.parentElement.style.setProperty("height", "auto", "important");
        rootEl.parentElement.style.setProperty("touch-action", "pan-y", "important");
      }
      const zenView = document.getElementById("zen-app-view");
      if (zenView) {
        zenView.style.setProperty("overflow", "visible", "important");
        zenView.style.setProperty("height", "auto", "important");
      }
      syncViewportClass();
      window.dispatchEvent(new Event("resize"));

      // 5. Start music if available
      const audio = document.querySelector("audio");
      if (audio && audio.paused) {
        audio.play().catch(() => {});
      }

      // 6. One-time 2s auto-scroll: if user scrolls at any point, cancel permanently
      if (!autoScrollScheduled) {
        autoScrollScheduled = true;
        let userScrolled = false;
        const markScrolled = () => {
          userScrolled = true;
        };
        setTimeout(() => {
          window.addEventListener("wheel", markScrolled, { passive: true, once: true });
          window.addEventListener("touchmove", markScrolled, { passive: true, once: true });
          window.addEventListener("keydown", markScrolled, { passive: true, once: true });
          window.addEventListener("scroll", () => {
            if (window.scrollY > 2) userScrolled = true;
          }, { passive: true, once: true });
        }, 250);
        setTimeout(() => {
          if (!userScrolled && window.scrollY <= 2) {
            initAutoScroll(0);
          }
        }, 2000);
      }
    };

    btn.addEventListener("click", handleOpen);
  }

  // 3c. Auto-scroll gently down the page (pauses on user interaction)
  function initAutoScroll(startDelay = 1000) {
    const scrollCfg = cfg.autoScroll || { enabled: true, speed: 0.8 };
    if (!scrollCfg.enabled) return;

    let active = true;
    const speed = Math.max(1, scrollCfg.speed || 0.8);

    const stop = () => {
      active = false;
    };
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { passive: true, once: true });

    let timer = null;
    const start = () => {
      if (!active) return;
      timer = setInterval(() => {
        if (!active) {
          clearInterval(timer);
          return;
        }
        const maxScroll = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight;
        if (window.scrollY < maxScroll - 1) {
          window.scrollBy({ top: speed, behavior: "instant" });
        } else {
          active = false;
          clearInterval(timer);
        }
      }, 25);
    };

    if (startDelay <= 0) start();
    else setTimeout(start, startDelay);
  }

  // 4. Countdown timer
  function initCountdown() {
    const targetStr = cfg.events && cfg.events.countdownTarget;
    if (!targetStr) return;
    const targetTime = new Date(targetStr).getTime();
    if (isNaN(targetTime)) return;

    const cdContainer = document.querySelector(".count-down .countdown-inner");
    if (!cdContainer) return;

    function update() {
      const now = Date.now();
      const diff = Math.max(0, targetTime - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const nums = cdContainer.querySelectorAll(".countdown-num, .cd-num, [data-cd-unit]");
      if (nums.length >= 4) {
        nums[0].textContent = String(days).padStart(2, "0");
        nums[1].textContent = String(hours).padStart(2, "0");
        nums[2].textContent = String(minutes).padStart(2, "0");
        nums[3].textContent = String(seconds).padStart(2, "0");
      }
    }

    update();
    setInterval(update, 1000);
  }

  // 4b. Move Google Map iframe OUTSIDE zoomed #page-root-container so Chrome renders it crisp & full-width on mobile
  function initMapLink() {
    const mapUrl = cfg.events && cfg.events.ceremony && cfg.events.ceremony.mapUrl;
    const iframe = document.querySelector('iframe[title="Google Map"]');
    const zenView = document.getElementById("zen-app-view");
    const root = document.getElementById("page-root-container");
    if (!iframe || !iframe.parentElement || !zenView || !root) return;

    const mapBox = iframe.parentElement;
    // Create a clean un-zoomed overlay wrapper inside #zen-app-view
    const overlay = document.createElement("div");
    overlay.id = "map-unzoomed-overlay";
    overlay.style.cssText =
      "position:absolute;z-index:51;border-radius:24px;overflow:hidden;box-shadow:0 6px 20px rgba(81,20,25,0.12);background:#eee;cursor:pointer;";

    // Move the iframe into the un-zoomed wrapper at crisp 100% x 100%
    iframe.style.cssText = "width:100%;height:100%;border:0;display:block;pointer-events:none;";
    overlay.appendChild(iframe);

    // Hide the old "Mở" / bounce button inside mapBox and add a clean pill button at bottom center
    mapBox.innerHTML = "";
    const btn = document.createElement("div");
    btn.textContent = "Mở bản đồ chỉ đường";
    btn.style.cssText =
      "position:absolute;bottom:12px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,0.96);color:#511419;padding:7px 16px;border-radius:999px;font-size:13px;font-weight:700;font-family:BaskervilleBook,serif;box-shadow:0 3px 12px rgba(0,0,0,0.18);white-space:nowrap;pointer-events:none;";
    overlay.appendChild(btn);
    zenView.appendChild(overlay);

    function positionOverlay() {
      const zRect = zenView.getBoundingClientRect();
      const bRect = mapBox.getBoundingClientRect();
      if (bRect.width === 0 || bRect.height === 0) return;
      overlay.style.left = `${bRect.left - zRect.left}px`;
      overlay.style.top = `${bRect.top - zRect.top}px`;
      overlay.style.width = `${bRect.width}px`;
      overlay.style.height = `${bRect.height}px`;
    }

    positionOverlay();
    window.addEventListener("resize", positionOverlay);
    setTimeout(positionOverlay, 400);

    if (mapUrl) {
      overlay.addEventListener("click", () => {
        window.open(mapUrl, "_blank", "noopener,noreferrer");
      });
    }
  }

  // 5. Audio control
  function initAudio() {
    const wrapper = document.getElementById("audio-control-wrapper");
    const audio = document.querySelector("audio");
    if (!wrapper || !audio) return;

    const toggle = wrapper.querySelector(".audio-toggle") || wrapper;
    let isPlaying = false;

    function syncUI() {
      toggle.classList.toggle("mrotate", isPlaying);
    }

    toggle.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => {
          isPlaying = true;
          syncUI();
        }).catch(() => {});
      } else {
        audio.pause();
        isPlaying = false;
        syncUI();
      }
    });

    if (cfg.music && cfg.music.autoPlayOnInteract) {
      const startOnce = () => {
        if (audio.paused) {
          audio.play().then(() => {
            isPlaying = true;
            syncUI();
          }).catch(() => {});
        }
        document.removeEventListener("click", startOnce);
        document.removeEventListener("touchstart", startOnce);
      };
      document.addEventListener("click", startOnce, { once: true });
      document.addEventListener("touchstart", startOnce, { once: true });
    }
  }

  // Helper: Submit data to Google Apps Script Web App
  async function sendToSheet(payload) {
    const url = cfg.googleSheets && cfg.googleSheets.gasWebAppUrl;
    if (!url) {
      console.warn("Chưa cấu hình gasWebAppUrl trong config.js", payload);
      return { ok: false, reason: "missing_webhook" };
    }
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { ok: true };
  }

  // 6. RSVP Form
  function initRsvpForm() {
    const form = document.querySelector("form.zl-form-controls");
    if (!form) return;

    const radios = form.querySelectorAll('input[type="radio"]');
    radios.forEach((radio) => {
      if (!radio.name) radio.name = "rsvp-attending";
      radio.addEventListener("change", () => {
        radios.forEach((r) => {
          r.checked = r === radio;
          const span = r.closest(".ant-radio");
          if (span) span.classList.toggle("ant-radio-checked", r === radio);
        });
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = form.querySelector("#rsvp-name");
      const checkedRadio = form.querySelector('input[type="radio"]:checked');
      const guestsInput = form.querySelector("#rsvp-guests, select[name='guests'], input[name='guests']");
      const submitBtn = e.submitter || form.querySelector('button[type="submit"], button');

      const name = (nameInput && nameInput.value.trim()) || guestName || "Ẩn danh";
      const attending = checkedRadio ? checkedRadio.value : "yes";
      const guests = guestsInput ? Number(guestsInput.value) || 1 : 1;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.75";
        submitBtn.style.cursor = "not-allowed";
        submitBtn.innerHTML = '<span style="display:inline-flex;align-items:center;justify-content:center;gap:8px;"><span style="width:14px;height:14px;border:2px solid rgba(255,255,255,0.4);border-top-color:#fff;border-radius:50%;animation:wlSpin 0.7s linear infinite;"></span>Đang gửi...</span>';
      }

      try {
        const [res] = await Promise.all([
          sendToSheet({
            type: "rsvp",
            name,
            attending: attending === "yes" ? "Có, tôi sẽ tham dự" : "Rất tiếc, tôi không thể tham dự",
            guests,
          }),
          new Promise((r) => setTimeout(r, 350)),
        ]);

        if (res.ok) {
          showToast("Cảm ơn bạn đã xác nhận tham dự!");
        } else {
          showToast("Chưa cấu hình gasWebAppUrl trong config.js!");
        }
      } catch (err) {
        showToast("Có lỗi xảy ra khi gửi xác nhận. Vui lòng thử lại!");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = "1";
          submitBtn.style.cursor = "pointer";
          submitBtn.textContent = "Gửi xác nhận";
        }
      }
    });
  }

  // 7. Toolbar & Wishes Modal
  function initToolbarAndWishesModal() {
    const rsvpBtn = document.querySelector(".bar-rsvp-btn");
    if (rsvpBtn) {
      rsvpBtn.addEventListener("click", () => {
        const form = document.querySelector("form.zl-form-controls");
        if (form) form.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    const msgBtn = document.querySelector(".bar-msg-btn");
    if (!msgBtn) return;

    const modal = document.createElement("div");
    modal.id = "wishes-modal";
    modal.style.cssText =
      "display:none;position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.6);align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML = `
      <div style="background:#fff;border-radius:12px;max-width:420px;width:100%;padding:24px;box-shadow:0 10px 30px rgba(0,0,0,0.25);font-family:sans-serif;position:relative;">
        <button type="button" id="wishes-close" style="position:absolute;top:12px;right:14px;background:none;border:none;font-size:22px;cursor:pointer;color:#666;">&times;</button>
        <h3 style="margin:0 0 16px;font-size:20px;color:#5d041e;text-align:center;">Gửi Lời Chúc</h3>
        <form id="wishes-form" style="display:flex;flex-direction:column;gap:12px;">
          <input id="wish-name" type="text" placeholder="Tên của bạn" required style="padding:10px 12px;border:1px solid #ddd;border-radius:8px;font-size:14px;" />
          <textarea id="wish-message" rows="4" placeholder="Nhập lời chúc mừng..." required style="padding:10px 12px;border:1px solid #ddd;border-radius:8px;font-size:14px;resize:vertical;"></textarea>
          <button type="submit" id="wish-submit" style="background:#5d041e;color:#fff;border:none;border-radius:8px;padding:12px;font-size:15px;cursor:pointer;font-weight:600;">Gửi lời chúc</button>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const wishName = modal.querySelector("#wish-name");
    if (guestName) wishName.value = guestName;

    msgBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
    modal.querySelector("#wishes-close").addEventListener("click", () => {
      modal.style.display = "none";
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.style.display = "none";
    });

    modal.querySelector("#wishes-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = modal.querySelector("#wish-submit");
      const name = wishName.value.trim() || "Ẩn danh";
      const message = modal.querySelector("#wish-message").value.trim();

      btn.disabled = true;
      btn.style.opacity = "0.75";
      btn.innerHTML = '<span style="display:inline-flex;align-items:center;justify-content:center;gap:8px;"><span style="width:14px;height:14px;border:2px solid rgba(255,255,255,0.4);border-top-color:#fff;border-radius:50%;animation:wlSpin 0.7s linear infinite;"></span>Đang gửi...</span>';
      try {
        const res = await sendToSheet({
          type: "wish",
          name,
          message,
        });
        if (res.ok) {
          showToast("Cảm ơn lời chúc tốt đẹp của bạn!");
          modal.querySelector("#wish-message").value = "";
          modal.style.display = "none";
        } else {
          showToast("Chưa cấu hình gasWebAppUrl trong config.js!");
        }
      } catch (err) {
        showToast("Có lỗi xảy ra. Vui lòng thử lại!");
      } finally {
        btn.disabled = false;
        btn.style.opacity = "1";
        btn.textContent = "Gửi lời chúc";
      }
    });
  }
})();
