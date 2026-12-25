/* =============================================================
   India Rentalz — App Script
   Renders repeatable data from constants.js into the DOM,
   then wires up all interactions.
   Static copy lives in index.html — nothing here touches it.
   ============================================================= */
(function () {
  "use strict";

  const S = window.SITE;
  if (!S) {
    console.error("SITE data not found. Ensure constants.js loads before script.js.");
    return;
  }

  /* ---------- Helpers ---------- */
  const el   = (id)       => document.getElementById(id);
  const set  = (id, html) => { const n = el(id); if (n) n.innerHTML = html; };
  const icon = (name)     => `<i data-lucide="${name}"></i>`;
  const esc  = (str)      => String(str).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
  const THANK_YOU_URL = "./page/thank-you.html";
  const FIREBASE_WAIT_MS = 8000;

  function getLeadStore() {
    if (window.firebaseLeadStore) return Promise.resolve(window.firebaseLeadStore);
    if (window.firebaseLeadStoreReady) return window.firebaseLeadStoreReady;

    return new Promise((resolve) => {
      const timeout = window.setTimeout(() => {
        window.removeEventListener("firebaseLeadStoreReady", onReady);
        resolve(window.firebaseLeadStore || null);
      }, FIREBASE_WAIT_MS);

      function onReady(event) {
        window.clearTimeout(timeout);
        resolve(event.detail || window.firebaseLeadStore || null);
      }

      window.addEventListener("firebaseLeadStoreReady", onReady, { once: true });
    });
  }

  function toPayload(formData, meta) {
    return {
      ...Object.fromEntries(formData.entries()),
      formId: meta.formId,
      formType: meta.formType,
      sourceSection: meta.sourceSection,
    };
  }

  /* ============================================================
     RENDER — one function per dynamic section
     ============================================================ */

  /* Hero — use-case pills + value-prop rows */
  function renderHeroLists() {
    set("heroUseCases",
      S.heroUseCases.map((u) => `<li>${esc(u)}</li>`).join("")
    );
    set("heroValueProps",
      S.heroValueProps.map((v) =>
        `<li>${icon("check-circle-2")}${esc(v)}</li>`
      ).join("")
    );
  }

  /* Lead-capture form fields */
  function renderFormFields(mountId = "formFields", prefix = "f") {
    const fullWidth = new Set(["requirement"]);
    set(mountId, S.form.fields.map((f) => {
      const req      = f.required ? ' <span class="req">*</span>' : "";
      const fullCls  = fullWidth.has(f.name) ? " full" : "";
      const id       = `${prefix}_${f.name}`;
      const control  = f.type === "select"
        ? `<select id="${id}" name="${f.name}" ${f.required ? "required" : ""}>
             <option value="" disabled selected>Select&hellip;</option>
             ${f.options.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}
           </select>`
        : `<input
             id="${id}" name="${f.name}" type="${f.type}"
             placeholder="${esc(f.placeholder || "")}"
             ${f.required ? "required" : ""}
              ${f.type === "number" ? 'min="5"' : ""}
           />`;
      return `
        <div class="field${fullCls}" data-field="${f.name}">
          <label for="${id}">${esc(f.label)}${req}</label>
          ${control}
          <span class="field-error"></span>
        </div>`;
    }).join(""));
  }

  /* Problem cross-list */
  function renderProblemList() {
    set("problemList",
      S.problemList.map((item) => `
        <li class="wheel-item">
          <span class="wheel-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${item.svg}</svg></span>
          <span>${esc(item.text)}</span>
        </li>`
      ).join("")
    );
  }

  /* Solution benefit grid */
  function renderSolutionList() {
    set("solutionList",
      S.solutionList.map((item) => `
        <li class="benefit">
          <span class="benefit-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${item.svg}</svg></span>
          <span>${esc(item.text)}</span>
        </li>`
      ).join("")
    );
  }

  /* Comparison table (column headers + all rows) */
  function renderCompareTable() {
    const { columns, rows } = S.comparison;
    const heads =
      `<div class="compare-col-head buy">${icon("x")}${esc(columns.buy)}</div>` +
      `<div class="compare-col-head rent">${icon("check")}${esc(columns.rent)}</div>`;
    const cells = rows.map((r) =>
      `<div class="compare-cell buy">${icon("minus")}${esc(r.buy)}</div>` +
      `<div class="compare-cell rent">${icon("check")}${esc(r.rent)}</div>`
    ).join("");
    set("compareTable", heads + cells);
  }

  /* Button that covers its whole tile and opens the quote popup with this
     item already chosen under "Requirement" */
  const quoteButton = (it, label) =>
    `<button type="button" class="tile-btn" aria-haspopup="dialog" data-requirement="${esc(it.requirement || it.name)}">${label}</button>`;

  /* Equipment tiles */
  function renderEquipment() {
    set("equipmentGrid", S.products.map((it) => `
      <article class="equip-tile">
        <div class="equip-text">
          <h3>${quoteButton(it, esc(it.name))}</h3>
          <p>${esc(it.desc)}</p>
        </div>
        <img src="${esc(it.image)}" alt="" width="${it.width}" height="${it.height}" loading="lazy" />
      </article>`
    ).join(""));

    // Second copy makes the phone loop seamless; CSS hides it on larger screens.
    const grid = el("equipmentGrid");
    if (!grid) return;
    const copy = grid.cloneNode(true);
    copy.removeAttribute("id");
    copy.classList.add("equip-copy");
    copy.setAttribute("aria-hidden", "true");
    copy.querySelectorAll("button").forEach((b) => { b.tabIndex = -1; });
    grid.after(copy);

    // Hold the loop still while it is being touched, so a tap hits the right tile
    const box = grid.closest(".equip-window");
    if (!box) return;
    box.addEventListener("pointerdown", () => box.classList.add("is-paused"));
    ["pointerup", "pointercancel"].forEach((type) =>
      window.addEventListener(type, () => box.classList.remove("is-paused")));
  }

  /* Product range — icon tiles */
  function renderProductRange() {
    set("productRangeGrid", S.productRange.map((it) => `
      <li class="range-tile">
        <svg viewBox="0 0 48 48" aria-hidden="true">${it.svg}</svg>
        ${quoteButton(it, esc(it.name).replace(" / ", "&nbsp;/ "))}
      </li>`
    ).join(""));
  }

  /* Product range on phones — drifts sideways in an endless loop.
     It is a normal scroll area, so swiping works; a touch pauses the drift. */
  function initRangeCarousel() {
    const box = el("productRangeWindow");
    const grid = el("productRangeGrid");
    if (!box || !grid) return;

    const copy = grid.cloneNode(true);
    copy.removeAttribute("id");
    copy.classList.add("range-clone");
    copy.setAttribute("aria-hidden", "true");
    copy.querySelectorAll("button").forEach((b) => { b.tabIndex = -1; });
    grid.after(copy);

    const SPEED = 36;            // pixels per second
    const RESUME_MS = 1500;      // wait after the last touch or swipe movement
    const phone = window.matchMedia("(max-width: 619.98px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true, touching = false, resumeAt = 0, pos = 0, last = 0, frame = 0;

    const loopWidth = () => copy.offsetLeft - grid.offsetLeft;
    const wait = () => { resumeAt = performance.now() + RESUME_MS; };

    function step(now) {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      const width = loopWidth();
      // scrollLeft may be rounded by the browser, so only trust it after a swipe
      if (Math.abs(box.scrollLeft - pos) > 2) { pos = box.scrollLeft; wait(); }
      if (!touching && now >= resumeAt && width > 0) {
        pos = (pos + SPEED * dt) % width;
        box.scrollLeft = pos;
      }
      frame = requestAnimationFrame(step);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (!phone.matches) { box.scrollLeft = pos = 0; return; }
      if (calm.matches || !visible) return;
      pos = box.scrollLeft;
      last = performance.now();
      frame = requestAnimationFrame(step);
    }

    box.addEventListener("touchstart", () => { touching = true; }, { passive: true });
    ["touchend", "touchcancel"].forEach((type) =>
      box.addEventListener(type, () => { touching = false; wait(); }, { passive: true }));
    phone.addEventListener("change", update);
    calm.addEventListener("change", update);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(box);
    }
    update();
  }

  /* Service packs — scale-based plan cards (image + title + short desc; details in modal) */
  function renderServicePacks() {
    set("servicePacksGrid", S.servicePacks.map((p, i) => `
      <article class="pack-card" data-reveal>
        <div class="pack-media">
          <span class="pack-devices">${esc(p.devices)}</span>
          <img src="${esc(p.image)}" alt="${esc(p.plan)}" loading="lazy" width="320" height="200" />
        </div>
        <div class="pack-body">
          <span class="pack-name">${esc(p.plan)}</span>
          <p class="pack-desc">${esc(p.desc)}</p>
          <button type="button" class="btn btn-outline btn-block pack-more" data-pack="${i}">
            View More ${icon("arrow-right")}
          </button>
        </div>
      </article>`
    ).join(""));
  }

  /* Card grid (shared renderer for non-carousel cards) */
  function renderCardGrid(items, mountId) {
    set(mountId, items.map((it) => `
      <article class="card" data-reveal>
        <div class="card-icon${it.image ? " card-icon--art" : ""}">
          ${it.image
            ? `<img class="card-icon-image" src="${esc(it.image)}" alt="" loading="lazy" width="96" height="96" />`
            : icon(it.icon)}
        </div>
        <h3>${esc(it.name)}</h3>
        <p>${esc(it.desc)}</p>
      </article>`
    ).join(""));
  }

  /* Feature tiles */
  function renderFeatures() {
    set("featuresGrid", S.features.map((it) => `
      <li class="why-item">
        <span class="why-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${it.svg}</svg></span>
        <div>
          <h3>${esc(it.name)}</h3>
          <p>${esc(it.desc)}</p>
        </div>
      </li>`
    ).join(""));
  }

  /* Lifecycle checklist */
  function renderLifecycleList() {
    set("lifecycleList",
      S.lifecycleList.map((item) =>
        `<li>${icon("check")}${esc(item)}</li>`
      ).join("")
    );
  }

  /* Final CTA — three separate lists */
  function renderFinalSection() {
    set("finalPoints",
      S.finalPoints.map((p) =>
        `<li>${icon("chevron-right")}${esc(p)}</li>`
      ).join("")
    );
    set("finalDevices",
      S.finalDevices.map((d) => `<li>${esc(d)}</li>`).join("")
    );
    set("finalDiscover",
      S.finalDiscover.map((d) =>
        `<li>${icon("check")}${esc(d)}</li>`
      ).join("")
    );
  }

  /* Contact links + copyright year */
  function renderFooter() {
    set("footerContact",
      `<a href="tel:${esc(S.brand.phone).replace(/\s/g, "")}">${esc(S.brand.phone)}</a>
       <a href="mailto:${esc(S.brand.email)}">${esc(S.brand.email)}</a>`
    );

    const yearEl = el("footerYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* ============================================================
     INTERACTIONS
     ============================================================ */

  function initLeadForm(formId, statusId, options = {}) {
    const form   = el(formId);
    const status = el(statusId);
    if (!form) return;
    const submitBtn = form.querySelector('button[type="submit"]');
    const defaultBtnText = submitBtn ? submitBtn.textContent : "";

    const fieldErrors = {
      name:        "Please enter your full name.",
      company:     "Please enter your company name.",
      email:       "Please enter a valid business email.",
      mobile:      "Please enter a valid 10-digit mobile number.",
      requirement: "Please select a requirement.",
      devices:     "Minimum 5 devices required.",
      city:        "Please enter your city or location.",
    };

    const validators = {
      email:  (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      tel:    (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, "")),
      number: (v) => Number(v) >= 5,
    };

    const validateField = (input) => {
      const wrap = input.closest(".field");
      const val  = input.value.trim();
      const err  = wrap.querySelector(".field-error");
      let ok = !(input.required && !val);
      if (ok && val && validators[input.type]) ok = validators[input.type](val);
      wrap.classList.toggle("has-error", !ok);
      if (!ok && err) {
        const fieldName = wrap.dataset.field || input.name;
        err.textContent = fieldErrors[fieldName] || "Please fill this field correctly.";
      }
      return ok;
    };

    form.querySelectorAll("input, select").forEach((input) => {
      input.addEventListener("blur",  () => validateField(input));
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("has-error")) validateField(input);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let valid = true;
      let first = null;
      form.querySelectorAll("input, select").forEach((input) => {
        if (!validateField(input)) { valid = false; first = first || input; }
      });
      if (!valid) {
        status.textContent = "Please correct the highlighted fields.";
        status.className = "form-status error";
        if (first) first.focus();
        return;
      }

      const formData = new FormData(form);
      const payload = toPayload(formData, {
        formId,
        formType: options.formType || "inline",
        sourceSection: options.sourceSection || "hero",
      });

      try {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending OTP...";
        }
        status.textContent = "Preparing secure lead capture...";
        status.className = "form-status";

        const leadStore = await getLeadStore();
        if (!leadStore || typeof leadStore.submitLeadWithOtp !== "function") {
          throw new Error("Firebase lead store did not load. Check config.js and Firebase SDK script loading.");
        }

        if (leadStore.initError) {
          throw leadStore.initError;
        }

        const otp = leadStore.generateOtp();

        status.textContent = "Submitting your request...";
        const docId = await leadStore.submitLeadWithOtp(payload, otp);

        sessionStorage.setItem("ir_lead_doc_id", docId);
        sessionStorage.setItem("ir_lead_name", payload.name || "");
        sessionStorage.setItem("ir_lead_email", payload.email || "");
        sessionStorage.setItem("ir_lead_requirement", payload.requirement || "");

        const recipient = leadStore.getRecipientNumber(payload.mobile);
        await leadStore.sendOtp(recipient, otp);

        showOtpVerification(form, status, submitBtn, defaultBtnText, docId, leadStore);
      } catch (error) {
        console.error("Lead submission failed:", error);
        status.textContent = error && error.message
          ? "We could not submit your request: " + error.message
          : "We could not submit your request. Please try again.";
        status.className = "form-status error";
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnText;
        }
      }
    });

    function showOtpVerification(form, status, submitBtn, defaultBtnText, docId, leadStore) {
      if (submitBtn) {
        submitBtn.style.display = "none";
      }

      var existing = form.querySelector(".otp-verify-box");
      if (existing) existing.remove();

      var otpBox = document.createElement("div");
      otpBox.className = "otp-verify-box";
      otpBox.innerHTML =
        '<p class="otp-label">Enter the 5-digit OTP sent to your mobile</p>' +
        '<div class="otp-input-row">' +
          '<input class="otp-input" type="text" inputmode="numeric" maxlength="5" pattern="[0-9]{5}" autocomplete="one-time-code" placeholder="00000" />' +
        '</div>' +
        '<button class="btn btn-primary btn-block otp-verify-btn" type="button">Verify OTP</button>' +
        '<button class="btn btn-link otp-resend-btn" type="button" disabled>Resend OTP <span class="otp-timer">(30s)</span></button>' +
        '<p class="form-status otp-status" role="status" aria-live="polite"></p>';
      form.appendChild(otpBox);
      status.style.display = "none";

      var otpInput = otpBox.querySelector(".otp-input");
      var verifyBtn = otpBox.querySelector(".otp-verify-btn");
      var resendBtn = otpBox.querySelector(".otp-resend-btn");
      var otpTimer = otpBox.querySelector(".otp-timer");
      var otpStatus = otpBox.querySelector(".otp-status");

      otpInput.focus();
      otpInput.value = "";
      otpStatus.textContent = "";
      otpStatus.className = "form-status otp-status";

      var resendCooldown = 30;
      var resendTimer = null;

      function startResendTimer() {
        resendBtn.disabled = true;
        resendCooldown = 30;
        if (otpTimer) otpTimer.textContent = "(" + resendCooldown + "s)";
        if (resendTimer) clearInterval(resendTimer);
        resendTimer = setInterval(function () {
          resendCooldown--;
          if (otpTimer) otpTimer.textContent = "(" + resendCooldown + "s)";
          if (resendCooldown <= 0) {
            clearInterval(resendTimer);
            resendTimer = null;
            resendBtn.disabled = false;
            if (otpTimer) otpTimer.textContent = "";
          }
        }, 1000);
      }
      startResendTimer();

      function cleanup() {
        if (resendTimer) clearInterval(resendTimer);
        if (otpBox) otpBox.style.display = "none";
        if (submitBtn) {
          submitBtn.style.display = "";
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnText;
        }
        status.style.display = "";
        status.className = "form-status error";
        status.textContent = "Verification cancelled. Please try again.";
      }

      verifyBtn.addEventListener("click", async function () {
        var userOtp = otpInput.value.trim();
        if (!/^\d{5}$/.test(userOtp)) {
          otpStatus.textContent = "Please enter a valid 5-digit OTP.";
          otpStatus.className = "form-status otp-status error";
          return;
        }
        verifyBtn.disabled = true;
        verifyBtn.textContent = "Verifying...";
        otpStatus.textContent = "";
        otpStatus.className = "form-status otp-status";

        try {
          await leadStore.verifyOtp(docId, userOtp);

          otpStatus.textContent = "OTP verified successfully!";
          otpStatus.className = "form-status otp-status success";
          form.reset();
          if (resendTimer) clearInterval(resendTimer);

          var params = new URLSearchParams({
            leadId: docId,
            name: sessionStorage.getItem("ir_lead_name") || "",
            email: sessionStorage.getItem("ir_lead_email") || "",
            requirement: sessionStorage.getItem("ir_lead_requirement") || "",
          });

          sessionStorage.removeItem("ir_lead_doc_id");
          sessionStorage.removeItem("ir_lead_name");
          sessionStorage.removeItem("ir_lead_email");
          sessionStorage.removeItem("ir_lead_requirement");

          window.location.assign(THANK_YOU_URL + "?" + params.toString());
        } catch (error) {
          console.error("OTP verification failed:", error);
          otpStatus.textContent = error && error.message
            ? error.message
            : "Verification failed. Please try again.";
          otpStatus.className = "form-status otp-status error";
          verifyBtn.disabled = false;
          verifyBtn.textContent = "Verify OTP";
          otpInput.value = "";
          otpInput.focus();
        }
      });

      resendBtn.addEventListener("click", async function () {
        resendBtn.disabled = true;
        resendBtn.textContent = "Resending...";
        otpStatus.textContent = "";
        otpStatus.className = "form-status otp-status";

        try {
          await leadStore.resendOtp(docId);
          otpStatus.textContent = "OTP resent successfully.";
          otpStatus.className = "form-status otp-status success";
          resendBtn.textContent = "Resend OTP ";
          startResendTimer();
        } catch (error) {
          console.error("Resend OTP failed:", error);
          otpStatus.textContent = error && error.message
            ? error.message
            : "Failed to resend OTP. Please try again.";
          otpStatus.className = "form-status otp-status error";
          resendBtn.disabled = false;
          resendBtn.textContent = "Resend OTP";
        }
      });
    }
  }

  function initForms() {
    initLeadForm("leadForm", "formStatus", {
      formType: "inline",
      sourceSection: "hero",
    });
    initLeadForm("modalLeadForm", "modalFormStatus", {
      formType: "modal",
      sourceSection: "quote-modal",
    });
  }

  /* Service-pack detail modal — opened from each card's "View More" button */
  function initPackModal() {
    const modal = el("packModal");
    const body  = el("packModalBody");
    if (!modal || !body) return;
    const dialog = modal.querySelector(".pack-dialog");
    let lastFocus = null;

    const featureList = (arr) =>
      arr.map((f) => `<li>${icon("check")}${esc(f)}</li>`).join("");

    const buildBody = (p) => `
      <div class="pack-modal-grid">
        <div class="pack-modal-media">
          <span class="pack-devices">${esc(p.devices)}</span>
          <img src="${esc(p.image)}" alt="${esc(p.plan)}" width="420" height="300" />
        </div>
        <div class="pack-modal-info">
          <div class="pack-modal-info-scroll">
            <span class="pack-name">${esc(p.plan)}</span>
            <h3 id="packModalTitle">${esc(p.plan)} &middot; ${esc(p.devices)}</h3>
            <p class="pack-desc">${esc(p.desc)}</p>

            <h4 class="pack-modal-subhead">${icon("package-check")} What's included</h4>
            <ul class="pack-features">${featureList(p.features)}</ul>
          </div>
          <div class="pack-modal-info-footer">
            <button type="button" class="btn btn-primary" data-pack-close>View Less</button>
          </div>
        </div>
      </div>`;

    const open = (index, trigger) => {
      const p = S.servicePacks[index];
      if (!p) return;
      body.innerHTML = buildBody(p);
      if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
      lastFocus = trigger || document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (dialog) dialog.scrollTop = 0;
      window.setTimeout(() => {
        const closeBtn = modal.querySelector(".pack-close");
        if (closeBtn) closeBtn.focus();
      }, 80);
    };
    const close = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    };

    // Open from any "View More" button.
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".pack-more");
      if (!btn) return;
      e.preventDefault();
      open(Number(btn.dataset.pack), btn);
    });

    // Backdrop / close-button.
    modal.querySelectorAll("[data-pack-close]").forEach((t) => t.addEventListener("click", close));

    // The in-modal quote CTA: close this modal first (capture phase runs before the
    // global quote handler, which then opens the quote modal). initPackModal is wired
    // before initQuoteModal so this listener registers first.
    document.addEventListener("click", (e) => {
      if (e.target.closest(".pack-modal-cta")) close();
    }, true);

    // Esc to close + focus trap.
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab" || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])")
      ).filter((n) => n.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  function initQuoteModal() {
    const modal = el("quoteModal");
    const dialog = modal ? modal.querySelector(".quote-dialog") : null;
    const closeTriggers = modal ? modal.querySelectorAll("[data-modal-close]") : [];
    let lastFocus = null;
    if (!modal || !dialog) return;

    const autoOpenKey = "ir_quote_modal_auto_opened";
    let autoOpenTimeout = null;

    const disableAutoOpen = () => {
      localStorage.setItem(autoOpenKey, "true");
      if (autoOpenTimeout) {
        clearTimeout(autoOpenTimeout);
        autoOpenTimeout = null;
      }
    };

    const focusableSelector = "a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])";
    let preset = "";
    const setRequirement = (value) => {
      const select = dialog.querySelector('select[name="requirement"]');
      if (!select) return;
      if (value) {
        // Products missing from the standard list are added under their own name
        if (!Array.from(select.options).some((o) => o.value === value)) select.add(new Option(value, value));
        select.value = value;
      } else if (preset && select.value === preset) {
        select.selectedIndex = 0;   // drop an earlier tile's choice for a general enquiry
      }
      preset = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const open = (trigger) => {
      disableAutoOpen();
      setRequirement((trigger && trigger.dataset.requirement) || "");
      lastFocus = trigger || document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      window.setTimeout(() => {
        const first = dialog.querySelector("input, select, button");
        if (first) first.focus();
      }, 80);
    };
    const close = () => {
      var modalForm = el("modalLeadForm");
      if (modalForm) {
        var otpBox = modalForm.querySelector(".otp-verify-box");
        if (otpBox) {
          otpBox.remove();
          var submitBtn = modalForm.querySelector('button[type="submit"]');
          if (submitBtn) submitBtn.style.display = "";
          var status = el("modalFormStatus");
          if (status) {
            status.style.display = "";
            status.textContent = "";
            status.className = "form-status";
          }
        }
      }
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
    };

    const handleQuoteClick = (e) => {
      const trigger = e.target.closest("a, button");
      if (!trigger || trigger.closest("#leadForm") || trigger.closest("#modalLeadForm")) return;
      const label = trigger.textContent.replace(/\s+/g, " ").trim().toLowerCase();
      const href = trigger.getAttribute("href") || "";
      const isQuote = trigger.hasAttribute("data-requirement") || label.includes("get custom quote") || label.includes("get my custom quote") ||
        label.includes("get quote") || label.includes("get rental pricing") ||
        (href === "#quote" && label.includes("quote"));
      if (!isQuote) return;
      e.preventDefault();
      e.stopPropagation();
      open(trigger);
    };

    document.addEventListener("click", handleQuoteClick, true);

    closeTriggers.forEach((trigger) => trigger.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const focusable = Array.from(dialog.querySelectorAll(focusableSelector))
        .filter((node) => !node.hasAttribute("disabled") && node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Auto-open modal after 3 seconds on landing if not done before
    if (!localStorage.getItem(autoOpenKey)) {
      autoOpenTimeout = window.setTimeout(() => {
        if (!modal.classList.contains("is-open")) {
          open();
        }
      }, 3000);
    }
  }

  function initNavbarState() {
    const navbar = el("navbar");
    if (!navbar) return;
    const onScroll = () => navbar.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((i) => io.observe(i));
  }

  function initBackToTop() {
    const btn = el("backToTop");
    if (btn) btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function initFloatingBar() {
    const bar = el("floatingBar");
    if (!bar) return;
    const onScroll = () => {
      bar.classList.toggle("is-visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ============================================================
     BOOT — render all dynamic sections, then wire interactions
     ============================================================ */
  function init() {
    renderHeroLists();
    renderFormFields("formFields", "f");
    renderFormFields("modalFormFields", "mf");
    renderProblemList();
    renderSolutionList();
    renderCompareTable();
    renderEquipment();
    renderProductRange();
    renderCardGrid(S.audiences, "audiencesGrid");
    renderServicePacks();
    renderFeatures();
    renderLifecycleList();
    renderFinalSection();
    renderFooter();

    initIcons();    // must run after all <i data-lucide> tags are in the DOM
    initRangeCarousel();
    initNavbarState();
    initPackModal();  // must wire before initQuoteModal (capture-order matters for the CTA)
    initQuoteModal();
    initForms();
    initReveal();
    initBackToTop();
    initFloatingBar();
  }

  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", init)
    : init();

})();
