(() => {
  // ---------- i18n Dictionary (KR / EN) ----------
  const EN = {
    pageTitle: "Hansem Village | 8 Min Walk to Baekseok Univ. · No Maintenance Fee Studio",
    skip: "Skip to main content",
    brandName: "Hansem Village",
    navFeatures: "Highlights",
    navOptions: "Amenities",
    navSpaces: "Room Tour",
    navLocation: "Location",
    navFaq: "FAQ",
    navContact: "Contact",
    callBtn: "Call Us",
    topContactLabel: "Owner Direct",
    copyPhoneBtn: "Copy",
    topBarAddr: "134-4 Munam-ro, Cheonan (5 min to Baekseok Side Gate)",
    mobileNavCall: "Call 010-4515-9624",
    mobileNavCall2: "Call 010-6427-7765",
    heroEyebrow: "Anseo-dong, Cheonan · 5 Min to Baekseok Side Gate · International Students Welcome",
    heroTitle: '0 KRW Fee · Fully Furnished,<br /><span class="highlight">5 Min to Baekseok Univ. Side Gate</span>',
    heroDesc:
      "Located right next to Bus 700 terminus, <strong>Hansem Village</strong> offers a fully furnished 33㎡ studio at <strong>more affordable rent than nearby studios</strong> (drum washer, fridge, induction stove, AC, 2 desks). With 0 KRW maintenance fee — Wi-Fi, Olleh TV, and off-peak hot water electricity all free — it is ideal for solo living or 2–3 roommates.",
    heroCtaPrimary: "Inquire / Book a Visit",
    heroCtaSecondary: "Explore Rooms",
    stat1Label: "Room Size",
    stat1Val: "33㎡ (10 pyeong) <span>2–3 roommates OK</span>",
    stat2Label: "Maintenance Fee",
    stat2Val: "0 KRW <span>Electricity only</span>",
    stat3Label: "Campus Access",
    stat3Val: "5 min walk <span>Side Gate · 8 min main</span>",
    stat4Label: "Parking",
    stat4Val: "Free Parking <span>Private lot</span>",
    heroBadgeTitle: "Owner-Managed · Fast Repairs",
    heroBadgeSub: "Annual / Semi-Annual · 134-4 Munam-ro",
    featuresTitle: "6 Reasons Students & Parents Choose Hansem Village",
    featuresSub: "No hidden monthly fees — just spacious rooms, quiet surroundings, and responsive owner management.",
    feat1Title: "More Affordable Rent · 0 KRW Maintenance Fee",
    feat1Desc:
      "Enjoy <strong>lower, student-friendly rent compared to nearby studios</strong> — plus free high-speed internet, Olleh TV, and <strong>off-peak hot water electricity</strong>. With no monthly management fee, <strong>you only pay for your own metered electricity</strong>.",
    feat2Title: "Spacious 33㎡ Layout · 2–3 Roommates OK",
    feat2Desc:
      "Much larger than typical studios, each unit comes with 2 study desks so you can live comfortably solo or share with 1–2 roommates.",
    feat3Title: "Dual Sliding Partition Doors",
    feat3Desc:
      "Separate sliding doors for both the entryway and kitchen block cooking smells and hallway noise while keeping your room warm in winter.",
    feat4Title: "Dedicated Private Parking Lot (Free)",
    feat4Desc:
      "Spacious private parking with covered bays right in front of the building — convenient for students with cars and visiting family.",
    feat5Title: "Direct Owner Management · Fast Maintenance",
    feat5Desc:
      "Managed directly by the building owner. Lighting, plumbing, and daily maintenance issues are resolved quickly.",
    feat6Title: "Quiet Study-Friendly Neighborhood",
    feat6Desc:
      "Tucked away from noisy commercial streets, offering a calm, peaceful environment to focus on exams, assignments, and rest.",
    optionsTitle: "Fully Furnished — Move In With Just Your Luggage",
    optionsSub: "All essential furniture and appliances are already provided to make moving effortless.",
    optGroup1: "Living & Study Area",
    opt1_1: "2 study desks & chairs (great for 2 roommates)",
    opt1_2: "Drawer cabinet & bed headboard / under-bed storage",
    opt1_3: "Large 2-door wardrobe",
    opt1_4: "Bed",
    opt1_5: "Flat-screen TV & stand",
    opt1_6: "Entryway sliding door & shoe cabinet",
    optGroup2: "Separate Kitchen & Laundry",
    opt2_1: "Room-to-kitchen partition door (odor & noise control)",
    opt2_2: "Private drum washing machine",
    opt2_3: "Induction electric cooktop",
    opt2_4: "Refrigerator & microwave",
    opt2_5: "Water purifier",
    opt2_6: "Sink, upper/lower cabinets & sunlit window",
    optGroup3: "Climate, Internet & Security",
    opt3_1: "Air conditioner",
    opt3_2: "Off-peak electric heating & individual thermostat",
    opt3_3: "Individual electric meter (pay only what you use)",
    opt3_4: "Free Internet, Olleh TV & off-peak hot water electricity",
    opt3_5: "Digital door lock",
    opt3_6: "Private bathroom with ventilation window",
    leaseTitle: "Lease Terms & Pricing",
    leaseDesc:
      "Both <strong>1-year (annual)</strong> and <strong>6-month (semi-annual)</strong> leases are available at <strong>more affordable rates than nearby studios</strong>. Rent varies by room and occupancy, and <strong>maintenance fee, internet, TV, and off-peak hot water electricity are free</strong>.",
    leaseTagAffordable: "Lower Rent Than Nearby",
    leaseTag1: "1-Year / 6-Month Lease",
    leaseTag2: "0 KRW Maintenance Fee",
    leaseTagFullOpt: "Fully Furnished",
    leaseTag3: "2–3 Roommates OK",
    spacesTitle: "Room Tour by Space",
    spacesSub: "Take a closer look at each area and its practical features. Click any photo to enlarge.",
    zoomChip: "Zoom",
    sp1Badge: "01 · Main Room & Study Area",
    sp1Title: "Spacious 33㎡ Room — Comfortable Solo or With Roommates",
    sp1Desc:
      "Far roomier than standard studios, equipped with 2 white desks, a mesh chair, TV with drawer cabinet, wall AC, and storage bed — plenty of room for solo living or 2–3 roommates.",
    sp1Pt1: "2 white desks, ergonomic mesh chair & extra chair",
    sp1Pt2: "Flat-screen TV, drawer cabinet, free Wi-Fi & Olleh TV",
    sp1Pt3: "Wall-mounted AC & individual heating thermostat",
    sp2Badge: "02 · Entryway Door & Wardrobe Storage",
    sp2Title: "Insulated Sliding Door With Spacious Wardrobe & Coat Rack",
    sp2Desc:
      "A glass-wood sliding partition separates the entryway from the main room to block hallway noise and winter drafts. Comes with a large 2-door wardrobe and a coat & shoe rack for tidy organization.",
    sp2Pt1: "Entryway sliding door for sound & thermal insulation",
    sp2Pt2: "Large 2-door wardrobe, coat hanger & shoe rack",
    sp2Pt3: "Keyless digital door lock",
    sp3Badge: "03 · Storage Bed & Rest Area",
    sp3Title: "Oak Storage Bed With Headboard Shelf & Drawers",
    sp3Desc:
      "Keep phones and daily essentials handy on the headboard shelf, and tuck seasonal bedding away in the under-bed drawers. Topped with a crisp white mattress cover for a cozy, clean rest.",
    sp3Pt1: "Headboard shelf & under-bed drawer oak frame",
    sp3Pt2: "Clean white fitted mattress cover",
    sp3Pt3: "Quiet sleeping corner inside the partitioned room",
    sp4Badge: "04 · Renovated Separate Kitchen & Laundry",
    sp4Title: "Modern Renovated Kitchen & Laundry — No Cooking Odors",
    sp4Desc:
      "Freshly renovated with dark-gray lower cabinets, white uppers, and marble-look tile behind a sliding glass door. Fully stocked with an LG Tromm drum washer, built-in induction cooktop, LG Smart Inverter fridge, microwave, and dish rack.",
    sp4Pt1: "Sliding door blocks cooking smells & washer noise",
    sp4Pt2: "LG Tromm drum washer, built-in induction & LG inverter fridge",
    sp4Pt3: "Microwave, wall dish rack & bright sunlit window",
    sp5Badge: "05 · Renovated Private Bathroom",
    sp5Title: "Modern Gray-Tiled Bathroom With Ventilation Window",
    sp5Desc:
      "Freshly renovated with modern gray tiles and a large exterior window to prevent humidity after showers. Features a wide mirror, sleek black cabinet, and free off-peak hot water electricity year-round.",
    sp5Pt1: "Modern gray-tile renovation & large ventilation window",
    sp5Pt2: "Wide mirror & sleek black storage cabinet",
    sp5Pt3: "Free off-peak hot water electricity (0 KRW fee)",
    sp6Badge: "06 · Building Exterior & Private Parking",
    sp6Title: "Clean Modern Exterior & Spacious Free Parking Lot",
    sp6Desc:
      "Well-kept modern gray-taupe building backed by a quiet wooded hillside, with a clean glass entrance on the ground floor and a spacious free private parking lot right in front.",
    sp6Pt1: "Clean modern exterior & owner-managed entrance",
    sp6Pt2: "Spacious private parking lot (free for residents & visitors)",
    sp6Pt3: "5 min walk to Baekseok Side Gate · Bus 700 terminus",
    locTitle: "Location & Nearby Universities",
    locSub: "5 min walk to Baekseok Univ. Side Gate (8 min to main gate), right beside the Bus 700 terminus.",
    mapBarText: "134-4 Munam-ro, Dongnam-gu, Cheonan (97 Anseo-dong) · 5 min walk to Baekseok Side Gate",
    naverMapShort: "Naver Map",
    kakaoMapShort: "Kakao Map",
    addrLabel: "Address (Road / Lot)",
    addrText: "134-4 Munam-ro, Dongnam-gu, Cheonan-si, Chungnam (97 Anseo-dong)",
    copyAddrBtn: "Copy Address",
    dir1Label: "Baekseok Univ.",
    dir1Val: "5 min walk to Baekseok Univ. Side Gate · 8 min walk to Main Gate (next to Hansol-Dusol Studio)",
    dir2Label: "By Bus",
    dir2Val: "Get off at <strong>Bus 700 Terminus</strong> (Anseo-dong), immediately on your right",
    dir3Label: "Nearby Campuses",
    dir3Val: "Baekseok Univ. · Dankook Univ. (Cheonan) · Hoseo Univ. · Sangmyung Univ.",
    dir4Label: "Parking",
    dir4Val: "Spacious private parking lot in front of the building (free for residents & visitors)",
    naverMapBtn: "Open in Naver Map",
    kakaoMapBtn: "Open in Kakao Map",
    routeBadge: "Anseo-dong University District",
    routeTitle: "Right Next to Bus 700 Terminus,<br />Easy Daily Commute",
    step1Title: "Hansem Village",
    step1Sub: "134-4 Munam-ro (97 Anseo-dong)",
    step2Title: "Bus 700 Terminus",
    step2Sub: "1 min walk · Direct to downtown Cheonan & Station",
    step3Title: "Baekseok University",
    step3Sub: "5 min walk to Side Gate · 8 min to Main Gate",
    step4Title: "Dankook · Hoseo · Sangmyung Univ.",
    step4Sub: "Easy access by bus or car in Anseo-dong",
    campusNote: "Call or text before visiting — the owner will guide your parking and show you available rooms.",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Quick answers for students attending Baekseok, Dankook, Hoseo, and Sangmyung universities.",
    faq1Q: "How far is it from Baekseok, Dankook, Hoseo, and Sangmyung Universities?",
    faq1A:
      "It is a <strong>5-minute walk to the Baekseok University Side Gate</strong> (8-minute walk to the main gate, right next to Hansol-Dusol Studio). With the <strong>Bus 700 terminus</strong> just 1 minute away, commuting to <strong>Dankook, Hoseo, and Sangmyung Universities (Cheonan)</strong> and downtown is very convenient.",
    faq2Q: "How much are the rent, maintenance fees, and utility bills?",
    faq2A:
      "Our rent is <strong>more affordable than comparable studios in Anseo-dong</strong>, with <strong>0 KRW monthly maintenance fee</strong> — internet, Olleh TV, and <strong>off-peak hot water electricity</strong> are all free. You only pay for your own regular electricity based on your individual meter.",
    faq3Q: "Can 2 or 3 friends live together as roommates?",
    faq3A:
      "Yes! Each room is a spacious <strong>33㎡ (10 pyeong)</strong> with 2 study desks included, making it comfortable for 1 person or 2–3 roommates.",
    faq4Q: "Is parking available?",
    faq4A:
      "Yes, there is a <strong>spacious private parking lot</strong> right in front of the building — free for residents and visitors.",
    faq5Q: "What lease terms are available and how do I schedule a visit?",
    faq5A:
      "Both <strong>1-year</strong> and <strong>6-month</strong> leases are available. Contact the owner directly at <a href=\"tel:010-4515-9624\">010-4515-9624</a> or <a href=\"tel:010-6427-7765\">010-6427-7765</a> by phone or SMS to check room availability.",
    contactTitle: "Room Inquiry & Visit",
    contactSub: "Direct owner consultation. Call or send an SMS anytime — international students are welcome!",
    phoneLabel1: "Owner Direct Contact 1",
    phoneLabel2: "Owner Direct Contact 2",
    callAction: "Call Now",
    smsAction: "Send SMS",
    smsHelperTitle: "Quick SMS Builder (Auto-Translated to Korean)",
    smsHelperDesc: "Select your preferences below — your SMS will include Korean so the owner can reply right away.",
    smsLeaseLabel: "Preferred Lease Term",
    optLeaseYear: "1-Year Lease (년세)",
    optLeaseHalf: "6-Month Lease (반년세)",
    optLeaseUndecided: "Undecided / Discuss",
    smsResLabel: "Number of Residents",
    optRes1: "1 Person",
    optRes2: "2 People (Roommates)",
    optRes3: "3 People (Roommates)",
    smsMoveLabel: "Preferred Move-in Timing",
    smsMovePlaceholder: "e.g., Before Spring semester / Late Feb",
    smsPreviewLabel: "Message Preview (KR + EN)",
    smsSendBtn: "Open SMS App",
    smsCopyBtn: "Copy Message",
    footerAddr: "134-4 Munam-ro, Dongnam-gu, Cheonan (97 Anseo-dong) · 5 min walk to Baekseok Side Gate (8 min main)",
    footerKeywords: "Baekseok Univ. Studio · Dankook · Hoseo · Sangmyung · Cheonan Anseo-dong Student Housing",
    footerContactLabel: "Contact",
    stickyCall: "Call Owner",
    stickySms: "SMS / Inquiry",
    toastAddrCopied: "Address copied to clipboard.",
    toastSmsCopied: "Inquiry message copied.",
    toastPhoneCopied: "Phone number copied (010-4515-9624).",
  };

  // Capture original Korean strings from DOM on load
  const KO = {
    pageTitle: document.title,
    smsMovePlaceholder: document.getElementById("move-in")?.placeholder || "예: 1학기 개강 전 / 2월 말",
    toastAddrCopied: "주소가 복사되었습니다.",
    toastSmsCopied: "문의 문구가 복사되었습니다.",
    toastPhoneCopied: "연락처(010-4515-9624)가 복사되었습니다.",
  };

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!(key in KO)) KO[key] = el.textContent;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (!(key in KO)) KO[key] = el.innerHTML;
  });

  let currentLang = "ko";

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
    return Array.from(document.querySelectorAll(".gallery-trigger"));
  }

  function renderLightbox(index) {
    if (!visibleTriggers.length) return;
    currentIndex = (index + visibleTriggers.length) % visibleTriggers.length;
    const trigger = visibleTriggers[currentIndex];
    const caption =
      currentLang === "en" && trigger.dataset.captionEn
        ? trigger.dataset.captionEn
        : trigger.dataset.caption || "";
    lightboxImg.src = trigger.dataset.full || "";
    lightboxImg.alt = caption || "한샘빌리지 사진";
    lightboxCaption.textContent = caption;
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

  // ---------- Copy Phone ----------
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", () => {
      const dict = currentLang === "en" ? EN : KO;
      copyText("010-4515-9624", dict.toastPhoneCopied);
    });
  }

  // ---------- Copy Address ----------
  const copyAddressBtn = document.getElementById("copy-address-btn");
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", () => {
      const dict = currentLang === "en" ? EN : KO;
      copyText("충남 천안시 동남구 문암로 134-4 (안서동 97번지)", dict.toastAddrCopied);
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
    const moveInRaw = moveInInput && moveInInput.value.trim() ? moveInInput.value.trim() : "";

    if (currentLang === "en") {
      const moveInKr = moveInRaw || "협의 희망";
      const moveInEn = moveInRaw || "Flexible";
      return `[EN 문의] 안녕하세요, 외국인 유학생입니다. 한샘빌리지 홈페이지 보고 문의드립니다. (${lease} / ${residents} / 입주 희망: ${moveInKr}) 공실 및 방문 가능 시간 문의드립니다.\n(Hi, I'm an international student inquiring about Hansem Village. Move-in: ${moveInEn})`;
    }

    const moveIn = moveInRaw || "협의 희망";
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
      const dict = currentLang === "en" ? EN : KO;
      copyText(buildSmsText(), dict.toastSmsCopied);
    });
  }

  // ---------- Language Switcher ----------
  const langBtns = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang, persist = true) {
    currentLang = lang === "en" ? "en" : "ko";
    const dict = currentLang === "en" ? EN : KO;

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (moveInInput) {
      moveInInput.placeholder = dict.smsMovePlaceholder;
    }

    langBtns.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateSmsPreview();

    if (persist) {
      try {
        localStorage.setItem("hansem_lang", currentLang);
      } catch {
        // ignore storage errors
      }
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
  });

  // Initial language detection: URL ?lang=en -> saved localStorage -> default ko
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let savedLang = null;
  try {
    savedLang = localStorage.getItem("hansem_lang");
  } catch {
    // ignore storage errors
  }

  if (urlLang === "en" || urlLang === "ko") {
    applyLanguage(urlLang, false);
  } else if (savedLang === "en") {
    applyLanguage("en", false);
  } else {
    updateSmsPreview();
  }

  // Initialize Lucide Icons
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
})();
