/**
 * THE ART INVITATION — ASHLEY MARTÍNEZ
 * Ticket Physics, Architectural Door Transition, Museum Wayfinding & Inspection Modal
 */

(function () {
  "use strict";

  const DATA = window.EXHIBITION_DATA;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

  // DOM References
  const body = document.body;
  const invitationStage = document.getElementById("invitation-stage");
  const ticketWrapper = document.getElementById("ticket-wrapper");
  const ticketShadow = document.getElementById("ticket-shadow");
  const ticketAssembly = document.getElementById("ticket-assembly");
  const ticketStub = document.getElementById("ticket-stub");
  const admissionStamp = document.getElementById("admission-stamp");
  const openInvitationBtn = document.getElementById("open-invitation-btn");
  const directAccessBtn = document.getElementById("direct-access-btn");
  const admissionGranted = document.getElementById("admission-granted");
  const museumDoors = document.getElementById("museum-doors");

  const museumMain = document.getElementById("museum-main");
  const museumNav = document.getElementById("museum-nav");
  const sideWayfinding = document.getElementById("side-wayfinding");
  const mobileRoomBar = document.getElementById("mobile-room-bar");
  const progressLine = document.getElementById("museum-progress-line");
  const navCurrentRoom = document.getElementById("nav-current-room");
  const keepsakeBtn = document.getElementById("keepsake-btn");
  const replayTicketBtn = document.getElementById("replay-ticket-btn");

  const collectionContainer = document.getElementById("collection-exhibition");
  const researchTable = document.getElementById("research-table");

  // Modal Elements
  const artworkModal = document.getElementById("artwork-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalZoomBtn = document.getElementById("modal-zoom-btn");
  const modalImgFrame = document.getElementById("modal-img-frame");
  const modalMainImg = document.getElementById("modal-main-img");
  const modalThumbs = document.getElementById("modal-thumbs");
  const modalPlateTag = document.getElementById("modal-plate-tag");
  const modalSpecLine = document.getElementById("modal-spec-line");
  const modalTitle = document.getElementById("modal-artwork-title");
  const modalYear = document.getElementById("modal-year");
  const modalTechnique = document.getElementById("modal-technique");
  const modalMaterials = document.getElementById("modal-materials");
  const modalDescription = document.getElementById("modal-description");
  const modalPrevBtn = document.getElementById("modal-prev-btn");
  const modalNextBtn = document.getElementById("modal-next-btn");

  // Archive Dialog Elements
  const archiveDialog = document.getElementById("archive-dialog");
  const archiveTitle = document.getElementById("archive-dialog-title");
  const archiveContent = document.getElementById("archive-dialog-content");
  const archiveCloseBtn = document.getElementById("archive-close-btn");
  const openCvBtn = document.getElementById("open-cv-btn");

  // Contact Form
  const visitorForm = document.getElementById("visitor-form");
  const formStatus = document.getElementById("form-status");

  let isOpening = false;
  let isEntered = false;
  let currentArtworkIndex = 0;

  /* ========================================================================
     01. RENDER COLLECTION (SALA 02) & RESEARCH TABLE (SALA 03)
     ======================================================================== */

  function renderCollection() {
    if (!collectionContainer || !DATA) return;

    const fragment = document.createDocumentFragment();

    DATA.artworks.forEach((work, index) => {
      const piece = document.createElement("article");
      piece.id = `plate-${work.id}`;
      piece.className = `exhibit-piece exhibit-piece--${index + 1}`;
      piece.setAttribute("data-reveal", "");

      const frameModifier =
        work.id === "el-valor-tapeado"
          ? "exhibit-frame exhibit-frame--compact"
          : work.id === "kali"
          ? "exhibit-frame exhibit-frame--tondo"
          : "exhibit-frame";

      const companionImg = work.images[1] ? work.images[1].src : "";

      piece.innerHTML = `
        <div
          class="exhibit-visual"
          role="button"
          tabindex="0"
          aria-label="Inspeccionar obra ${work.title}"
          data-open-artwork="${index}"
          data-cursor-label="INSPECTAR"
          data-parallax="${index % 2 === 0 ? "0.03" : "-0.025"}"
        >
          <span class="exhibit-float-num" aria-hidden="true">${work.plate}</span>
          <div class="${frameModifier}">
            <div class="exhibit-img-wrap">
              <img src="${work.mainImage}" alt="${work.title} — ${work.specLine}" loading="lazy" />
            </div>
          </div>
          ${
            companionImg
              ? `<div class="exhibit-companion-study" aria-hidden="true">
                  <img src="${companionImg}" alt="" loading="lazy" />
                  <span class="exhibit-companion-caption">${work.companionLabel}</span>
                </div>`
              : ""
          }
        </div>

        <div class="exhibit-plaque">
          <div class="exhibit-plaque__top">
            <span>PLACA ${work.plate} / 06</span>
            <span>${work.code}</span>
          </div>
          <h3 class="exhibit-plaque__title">“${work.title}”</h3>
          <div class="exhibit-plaque__specs">
            <div>
              <span class="spec-cell__k">AÑO</span>
              <span class="spec-cell__v">${work.year}</span>
            </div>
            <div>
              <span class="spec-cell__k">TÉCNICA</span>
              <span class="spec-cell__v">${work.technique}</span>
            </div>
            <div>
              <span class="spec-cell__k">MEDIDAS</span>
              <span class="spec-cell__v">${work.dimensions}</span>
            </div>
          </div>
          <p class="exhibit-plaque__desc">${work.description}</p>
          <button
            type="button"
            class="exhibit-inspect-btn"
            data-open-artwork="${index}"
            data-cursor-label="EXAMINAR"
          >
            <span>EXAMINAR OBRA Y DETALLES</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      `;

      fragment.appendChild(piece);
    });

    collectionContainer.appendChild(fragment);
  }

  function renderResearchTable() {
    if (!researchTable || !DATA) return;

    const pinVariants = ["a", "b", "c", "d", "e", "f"];
    const fragment = document.createDocumentFragment();

    DATA.processStudies.forEach((study, idx) => {
      const workIndex = DATA.artworks.findIndex((a) => a.id === study.artworkId);
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = `study-pin study-pin--${pinVariants[idx % pinVariants.length]}`;
      pin.setAttribute("data-reveal", "");
      pin.setAttribute("data-cursor-label", "VER DETALLE");
      pin.setAttribute("aria-label", `${study.caption}: ${study.note}`);
      pin.addEventListener("click", () => {
        if (workIndex >= 0) {
          openArtworkModal(workIndex, study.imageIndex);
        }
      });

      pin.innerHTML = `
        <img src="${study.src}" alt="${study.caption}" loading="lazy" />
        <div class="study-pin__meta">
          <span>${study.code}</span>
          <span>${study.caption}</span>
        </div>
      `;

      fragment.appendChild(pin);
    });

    researchTable.appendChild(fragment);
  }

  /* ========================================================================
     02. DETACHABLE TICKET INTERACTION & ARCHITECTURAL TRANSITION
     ======================================================================== */

  function setupTicketHoverTilt() {
    if (!ticketWrapper || !hasFinePointer || prefersReducedMotion) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let hovering = false;

    function tick() {
      if (!isOpening && !isEntered) {
        currentRx += (targetRx - currentRx) * 0.12;
        currentRy += (targetRy - currentRy) * 0.12;
        ticketWrapper.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;
        if (ticketShadow) {
          ticketShadow.style.transform = `translate(${(-currentRy * 2.4).toFixed(1)}px, ${(currentRx * 2.2).toFixed(1)}px)`;
        }
      }
      if (hovering || Math.abs(currentRx) > 0.02 || Math.abs(currentRy) > 0.02) {
        requestAnimationFrame(tick);
      }
    }

    ticketWrapper.addEventListener("pointerenter", () => {
      hovering = true;
      requestAnimationFrame(tick);
    });

    ticketWrapper.addEventListener("pointermove", (e) => {
      if (isOpening || isEntered) return;
      const rect = ticketWrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;

      targetRy = (nx - 0.5) * 7.2; // Clamped ±3.6deg
      targetRx = -(ny - 0.5) * 6.0; // Clamped ±3.0deg

      ticketWrapper.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
      ticketWrapper.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
    });

    ticketWrapper.addEventListener("pointerleave", () => {
      hovering = false;
      targetRx = 0;
      targetRy = 0;
    });
  }

  function setupStubDragToTear() {
    if (!ticketStub) return;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let movedDist = 0;
    let hasTriggeredByDrag = false;

    const getThreshold = () => (window.innerWidth <= 980 ? 48 : 58);

    ticketStub.addEventListener("pointerdown", (e) => {
      if (isOpening || isEntered) return;
      dragging = true;
      hasTriggeredByDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      movedDist = 0;
      ticketStub.style.transition = "none";
      ticketStub.setPointerCapture(e.pointerId);
    });

    ticketStub.addEventListener("pointermove", (e) => {
      if (!dragging || isOpening) return;
      const dx = Math.max(0, e.clientX - startX);
      const dy = Math.max(0, e.clientY - startY);
      const isMobile = window.innerWidth <= 980;
      movedDist = isMobile ? dy : Math.hypot(dx, dy * 0.4);

      const pullX = isMobile ? dx * 0.25 : dx;
      const pullY = isMobile ? dy : dy * 0.45;
      const rot = Math.min(18, movedDist * 0.16);

      ticketStub.style.transform = `translate(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
      if (movedDist > 12) {
        ticketAssembly.classList.add("is-tearing");
      }

      if (movedDist >= getThreshold() && !hasTriggeredByDrag) {
        hasTriggeredByDrag = true;
        dragging = false;
        ticketStub.style.transition = "";
        ticketStub.style.transform = "";
        triggerOpeningSequence(false);
      }
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      ticketStub.style.transition = "";
      ticketStub.style.transform = "";
      if (!hasTriggeredByDrag) {
        ticketAssembly.classList.remove("is-tearing");
        if (movedDist < 8) {
          triggerOpeningSequence(false);
        }
      }
    }

    ticketStub.addEventListener("pointerup", endDrag);
    ticketStub.addEventListener("pointercancel", endDrag);
    ticketStub.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpeningSequence(false);
      }
    });
  }

  function triggerOpeningSequence(instant) {
    if (isOpening || isEntered) return;
    isOpening = true;

    if (instant || prefersReducedMotion) {
      enterMuseumImmediately();
      return;
    }

    ticketWrapper.style.transform = "none";
    if (admissionStamp) admissionStamp.classList.add("is-stamped");
    ticketAssembly.classList.add("is-vibrating");

    setTimeout(() => {
      ticketAssembly.classList.remove("is-vibrating");
      ticketAssembly.classList.add("is-tearing");
    }, 220);

    setTimeout(() => {
      ticketAssembly.classList.add("is-torn");
      if (admissionGranted) admissionGranted.classList.add("is-visible");
    }, 460);

    setTimeout(() => {
      if (museumDoors) {
        museumDoors.classList.add("is-active");
      }
      ticketAssembly.classList.add("is-entering");
    }, 880);

    setTimeout(() => {
      enterMuseumState();
      if (museumDoors) {
        // Force reflow so doors start at 0% then part smoothly
        void museumDoors.offsetWidth;
        museumDoors.classList.add("is-opening");
      }
    }, 1260);

    setTimeout(() => {
      if (admissionGranted) {
        admissionGranted.classList.remove("is-visible");
      }
    }, 1900);

    setTimeout(() => {
      if (museumDoors) {
        museumDoors.classList.remove("is-active", "is-opening");
      }
      isOpening = false;
    }, 2500);
  }

  function enterMuseumImmediately() {
    enterMuseumState();
    isOpening = false;
  }

  function enterMuseumState() {
    isEntered = true;
    invitationStage.classList.add("is-dismissed");
    body.classList.remove("is-locked");
    museumMain.classList.add("is-entered");
    museumNav.classList.add("is-visible");
    if (sideWayfinding) sideWayfinding.classList.add("is-visible");
    if (mobileRoomBar) mobileRoomBar.classList.add("is-visible");
    window.scrollTo({ top: 0, behavior: "instant" });
    updateScrollProgress();
  }

  function replayInvitation() {
    isEntered = false;
    isOpening = false;
    const ticketBody = document.getElementById("ticket-body");
    if (ticketBody) ticketBody.style.transition = "none";
    if (ticketStub) ticketStub.style.transition = "none";

    ticketAssembly.classList.remove("is-vibrating", "is-tearing", "is-torn", "is-entering");
    if (admissionStamp) admissionStamp.classList.remove("is-stamped");
    if (admissionGranted) admissionGranted.classList.remove("is-visible");
    ticketWrapper.style.transform = "";
    ticketStub.style.transform = "";

    void ticketAssembly.offsetWidth;
    if (ticketBody) ticketBody.style.transition = "";
    if (ticketStub) ticketStub.style.transition = "";

    museumMain.classList.remove("is-entered");
    museumNav.classList.remove("is-visible");
    if (sideWayfinding) sideWayfinding.classList.remove("is-visible");
    if (mobileRoomBar) mobileRoomBar.classList.remove("is-visible");

    invitationStage.classList.remove("is-dismissed");
    body.classList.add("is-locked");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ========================================================================
     03. SCROLL SIGNAGE, REVEALS & MODERATE PARALLAX
     ======================================================================== */

  function updateScrollProgress() {
    if (!progressLine) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    progressLine.style.width = `${pct.toFixed(2)}%`;
  }

  function setupRoomObservers() {
    const rooms = document.querySelectorAll(".museum-room");
    const navLinks = document.querySelectorAll(".nav-room-link, .side-wayfinding__item, .mobile-room-bar a");

    const roomObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const roomId = entry.target.id;
            const title = entry.target.getAttribute("data-room-title");
            if (navCurrentRoom && title) {
              navCurrentRoom.textContent = title;
            }
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("data-room") === roomId);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    rooms.forEach((room) => roomObserver.observe(room));

    // Staggered reveal observer
    const revealTargets = document.querySelectorAll("[data-reveal]");
    if (prefersReducedMotion) {
      revealTargets.forEach((el) => el.classList.add("is-revealed"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealTargets.forEach((el) => revealObserver.observe(el));
    }

    // Moderate scroll parallax
    if (!prefersReducedMotion) {
      const parallaxEls = document.querySelectorAll("[data-parallax]");
      let ticking = false;

      const updateParallax = () => {
        const vh = window.innerHeight;
        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.getAttribute("data-parallax") || "0");
          const rect = el.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) {
            const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
            const y = centerOffset * factor;
            el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
          }
        });
        ticking = false;
      };

      window.addEventListener(
        "scroll",
        () => {
          updateScrollProgress();
          if (!ticking && isEntered) {
            ticking = true;
            requestAnimationFrame(updateParallax);
          }
        },
        { passive: true }
      );
    } else {
      window.addEventListener("scroll", updateScrollProgress, { passive: true });
    }
  }

  /* ========================================================================
     04. INDIVIDUAL ARTWORK EXHIBITION MODAL
     ======================================================================== */

  function openArtworkModal(workIndex, imageIndex = 0) {
    if (!DATA || !DATA.artworks[workIndex]) return;
    currentArtworkIndex = workIndex;
    const work = DATA.artworks[workIndex];

    modalPlateTag.textContent = `PLACA ${work.plate} / 06 // ${work.code}`;
    modalSpecLine.textContent = work.specLine;
    modalTitle.textContent = `“${work.title}”`;
    modalYear.textContent = work.year;
    modalTechnique.textContent = work.technique;
    modalMaterials.textContent = work.materials;
    modalDescription.textContent = work.description;

    modalImgFrame.classList.remove("is-zoomed");
    modalZoomBtn.textContent = "Ampliar imagen";
    modalMainImg.style.transformOrigin = "center center";

    const activeImg = work.images[imageIndex] || work.images[0];
    modalMainImg.src = activeImg.src;
    modalMainImg.alt = `${work.title} — ${activeImg.label}`;

    modalThumbs.innerHTML = "";
    work.images.forEach((imgObj, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `modal-thumb-btn${idx === imageIndex ? " is-active" : ""}`;
      btn.setAttribute("aria-label", imgObj.label);
      btn.innerHTML = `<img src="${imgObj.src}" alt="${imgObj.label}" />`;
      btn.addEventListener("click", () => {
        modalMainImg.src = imgObj.src;
        modalMainImg.alt = `${work.title} — ${imgObj.label}`;
        modalImgFrame.classList.remove("is-zoomed");
        modalZoomBtn.textContent = "Ampliar imagen";
        modalThumbs.querySelectorAll(".modal-thumb-btn").forEach((b, bIdx) => {
          b.classList.toggle("is-active", bIdx === idx);
        });
      });
      modalThumbs.appendChild(btn);
    });

    artworkModal.classList.add("is-open");
    artworkModal.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
    modalCloseBtn.focus();
  }

  function closeArtworkModal() {
    artworkModal.classList.remove("is-open");
    artworkModal.setAttribute("aria-hidden", "true");
    if (isEntered) {
      body.classList.remove("is-locked");
    }
  }

  function toggleModalZoom() {
    const zoomed = modalImgFrame.classList.toggle("is-zoomed");
    modalZoomBtn.textContent = zoomed ? "Reducir imagen" : "Ampliar imagen";
    if (!zoomed) {
      modalMainImg.style.transformOrigin = "center center";
    }
  }

  function setupModalEvents() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-artwork]");
      if (trigger) {
        const idx = parseInt(trigger.getAttribute("data-open-artwork"), 10);
        if (!Number.isNaN(idx)) openArtworkModal(idx, 0);
      }

      const jumpBtn = e.target.closest("[data-jump-plate]");
      if (jumpBtn) {
        const target = document.getElementById(`plate-${jumpBtn.getAttribute("data-jump-plate")}`);
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.target.matches("[data-open-artwork]") && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        const idx = parseInt(e.target.getAttribute("data-open-artwork"), 10);
        if (!Number.isNaN(idx)) openArtworkModal(idx, 0);
      }
      if (artworkModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeArtworkModal();
        if (e.key === "ArrowRight") {
          openArtworkModal((currentArtworkIndex + 1) % DATA.artworks.length, 0);
        }
        if (e.key === "ArrowLeft") {
          openArtworkModal((currentArtworkIndex - 1 + DATA.artworks.length) % DATA.artworks.length, 0);
        }
      } else if (archiveDialog.classList.contains("is-open") && e.key === "Escape") {
        closeArchiveDialog();
      }
    });

    modalCloseBtn.addEventListener("click", closeArtworkModal);
    modalZoomBtn.addEventListener("click", toggleModalZoom);
    modalImgFrame.addEventListener("click", toggleModalZoom);
    modalImgFrame.addEventListener("pointermove", (e) => {
      if (!modalImgFrame.classList.contains("is-zoomed")) return;
      const rect = modalImgFrame.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      modalMainImg.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
    });

    modalPrevBtn.addEventListener("click", () => {
      openArtworkModal((currentArtworkIndex - 1 + DATA.artworks.length) % DATA.artworks.length, 0);
    });
    modalNextBtn.addEventListener("click", () => {
      openArtworkModal((currentArtworkIndex + 1) % DATA.artworks.length, 0);
    });

    artworkModal.addEventListener("click", (e) => {
      if (e.target === artworkModal) closeArtworkModal();
    });
  }

  /* ========================================================================
     05. ARCHIVE DIALOG (CV SHEET & KEEPSAKE TICKET STUB)
     ======================================================================== */

  function openArchiveDialog(title, htmlContent) {
    archiveTitle.textContent = title;
    archiveContent.innerHTML = htmlContent;
    archiveDialog.classList.add("is-open");
    archiveDialog.setAttribute("aria-hidden", "false");
    archiveCloseBtn.focus();
  }

  function closeArchiveDialog() {
    archiveDialog.classList.remove("is-open");
    archiveDialog.setAttribute("aria-hidden", "true");
  }

  function setupArchiveDialogs() {
    if (openCvBtn) {
      openCvBtn.addEventListener("click", () => {
        openArchiveDialog(
          "CURRÍCULUM ORIGINAL // ASHLEY SARAÍ MARTÍNEZ PITA",
          `<img src="assets/artist/cv.png" alt="Hoja de currículum de Ashley Saraí Martínez Pita" style="width:100%; border:1px solid var(--hairline);" />`
        );
      });
    }

    if (keepsakeBtn) {
      keepsakeBtn.addEventListener("click", () => {
        openArchiveDialog(
          "TALÓN DE ADMISIÓN // KEEPSAKE NO. 001",
          `
          <div style="display:grid; gap:1.25rem;">
            <div style="padding:1.5rem; background:var(--bg-stub); border:1px dashed rgba(109,20,28,0.45); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
              <div>
                <div class="mono-tag" style="color:var(--burgundy);">ADMISSION GRANTED · ADMIT ONE</div>
                <div style="font-family:var(--font-serif); font-size:2rem; margin-top:0.25rem;">Invitation No. 001</div>
                <div class="mono-tag" style="margin-top:0.25rem;">ARTIST: ASHLEY MARTÍNEZ · PRIVATE COLLECTION</div>
              </div>
              <button type="button" id="dialog-replay-btn" class="replay-ticket-btn">
                Volver a desprender ticket
              </button>
            </div>
          </div>
          `
        );
        const btn = document.getElementById("dialog-replay-btn");
        if (btn) {
          btn.addEventListener("click", () => {
            closeArchiveDialog();
            replayInvitation();
          });
        }
      });
    }

    archiveCloseBtn.addEventListener("click", closeArchiveDialog);
    archiveDialog.addEventListener("click", (e) => {
      if (e.target === archiveDialog) closeArchiveDialog();
    });
  }

  /* ========================================================================
     06. VISITOR CONTACT FORM
     ======================================================================== */

  function setupVisitorForm() {
    if (!visitorForm) return;

    visitorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = visitorForm.nombre.value.trim();
      const apellido = visitorForm.apellido.value.trim();
      const email = visitorForm.email.value.trim();
      const mensaje = visitorForm.mensaje.value.trim();

      if (!nombre || !apellido || !email || !mensaje) {
        formStatus.textContent = "Por favor completa todos los campos requeridos (*).";
        return;
      }

      const subject = encodeURIComponent(`Consulta de exposición — ${nombre} ${apellido}`);
      const bodyText = encodeURIComponent(
        `Nombre: ${nombre} ${apellido}\nEmail: ${email}\n\nMensaje:\n${mensaje}`
      );

      formStatus.textContent = `Registro preparado para ${nombre} ${apellido}. Enviar por correo a `;
      const mailLink = document.createElement("a");
      mailLink.href = `mailto:sallydrxws@gmail.com?subject=${subject}&body=${bodyText}`;
      mailLink.textContent = "sallydrxws@gmail.com";
      mailLink.style.textDecoration = "underline";
      formStatus.appendChild(mailLink);
      formStatus.appendChild(document.createTextNode("."));
      visitorForm.reset();
    });
  }

  /* ========================================================================
     07. CUSTOM DESKTOP MUSEUM CURSOR
     ======================================================================== */

  function setupCustomCursor() {
    const cursor = document.getElementById("museum-cursor");
    const cursorLabel = document.getElementById("cursor-label");
    if (!cursor || !hasFinePointer || prefersReducedMotion) return;

    body.classList.add("custom-cursor-ready");
    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;

    function loop() {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      cursor.style.left = `${cx.toFixed(1)}px`;
      cursor.style.top = `${cy.toFixed(1)}px`;
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    document.addEventListener("pointermove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.add("is-visible");

      const labeled = e.target.closest("[data-cursor-label]");
      const interactive = e.target.closest("a, button, [role='button'], input, textarea");

      if (labeled) {
        cursorLabel.textContent = labeled.getAttribute("data-cursor-label");
        cursor.classList.add("has-label");
        cursor.classList.remove("is-hovering");
      } else if (interactive) {
        cursor.classList.remove("has-label");
        cursor.classList.add("is-hovering");
      } else {
        cursor.classList.remove("has-label", "is-hovering");
      }
    });

    document.addEventListener("pointerleave", () => {
      cursor.classList.remove("is-visible");
    });
  }

  /* ========================================================================
     INITIALIZATION
     ======================================================================== */

  function init() {
    renderCollection();
    renderResearchTable();
    setupTicketHoverTilt();
    setupStubDragToTear();
    setupRoomObservers();
    setupModalEvents();
    setupArchiveDialogs();
    setupVisitorForm();
    setupCustomCursor();

    if (openInvitationBtn) {
      openInvitationBtn.addEventListener("click", () => triggerOpeningSequence(false));
    }
    if (directAccessBtn) {
      directAccessBtn.addEventListener("click", () => triggerOpeningSequence(true));
    }
    if (replayTicketBtn) {
      replayTicketBtn.addEventListener("click", replayInvitation);
    }
  }

  init();
})();
