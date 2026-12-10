(() => {
  // ---------- Toast Helper ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast(successMsg);
    }
  }

  // ---------- Mobile Menu Toggle ----------
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Gallery Filtering ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });

      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.hidden = !match;
      });
    });
  });

  // ---------- Lightbox ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let visibleTriggers = [];
  let currentIndex = 0;

  function getVisibleTriggers() {
    return galleryItems
      .filter((item) => !item.hidden)
      .map((item) => item.querySelector(".gallery-trigger"))
      .filter(Boolean);
  }

  function renderLightbox(index) {
    if (!visibleTriggers.length) return;
    currentIndex = (index + visibleTriggers.length) % visibleTriggers.length;
    const trigger = visibleTriggers[currentIndex];
    lightboxImg.src = trigger.dataset.full || "";
    lightboxImg.alt = trigger.dataset.caption || "한샘빌리지 사진";
    lightboxCaption.textContent = trigger.dataset.caption || "";
  }

  function openLightbox(trigger) {
    visibleTriggers = getVisibleTriggers();
    const idx = visibleTriggers.indexOf(trigger);
    if (idx === -1) return;
    renderLightbox(idx);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightbox(currentIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightbox(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(currentIndex + 1);
  });

  // ---------- Copy Address ----------
  const copyAddressBtn = document.getElementById("copy-address-btn");
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", () => {
      copyText("충남 천안시 동남구 문암로 134-4 (안서동 97번지)", "주소가 복사되었습니다.");
    });
  }

  // ---------- SMS Inquiry Helper ----------
  const leaseSelect = document.getElementById("lease-type");
  const residentsSelect = document.getElementById("residents");
  const moveInInput = document.getElementById("move-in");
  const smsPreview = document.getElementById("sms-preview");
  const smsSendLink = document.getElementById("sms-send-link");
  const smsCopyBtn = document.getElementById("sms-copy-btn");

  function buildSmsText() {
    const lease = leaseSelect ? leaseSelect.value : "년세";
    const residents = residentsSelect ? residentsSelect.value : "1명";
    const moveIn = moveInInput && moveInInput.value.trim() ? moveInInput.value.trim() : "협의 희망";
    return `안녕하세요, 한샘빌리지 홈페이지 보고 문의드립니다. (${lease} / ${residents} 거주 예정 / 입주 희망 시기: ${moveIn}) 공실 여부와 방문 상담 가능 시간 문의드립니다.`;
  }

  function updateSmsPreview() {
    const text = buildSmsText();
    if (smsPreview) smsPreview.textContent = text;
    if (smsSendLink) {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      const separator = isIOS ? "&" : "?";
      smsSendLink.href = `sms:010-4515-9624${separator}body=${encodeURIComponent(text)}`;
    }
  }

  [leaseSelect, residentsSelect, moveInInput].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", updateSmsPreview);
    el.addEventListener("change", updateSmsPreview);
  });

  if (smsCopyBtn) {
    smsCopyBtn.addEventListener("click", () => {
      copyText(buildSmsText(), "문의 문구가 복사되었습니다.");
    });
  }

  updateSmsPreview();
})();
