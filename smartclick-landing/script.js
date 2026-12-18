document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Copy SHA-256 Checksum
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = "Đã copy!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = "Lỗi copy";
      }
    });
  });

  // 3. Download Modal Feedback
  const downloadModal = document.getElementById("downloadModal");
  const modalPkgName = document.getElementById("modalPkgName");
  const modalRetryLink = document.getElementById("modalRetryLink");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");

  function closeDownloadModal() {
    if (downloadModal) downloadModal.hidden = true;
  }

  document.querySelectorAll(".js-download-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const pkg = trigger.dataset.package || "SmartClick-Setup-v2.4.0.zip";
      const href = trigger.getAttribute("href") || `downloads/${pkg}`;
      if (modalPkgName) modalPkgName.textContent = pkg;
      if (modalRetryLink) modalRetryLink.setAttribute("href", href);
      if (downloadModal) downloadModal.hidden = false;
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeDownloadModal);
  if (modalOkBtn) modalOkBtn.addEventListener("click", closeDownloadModal);
  if (downloadModal) {
    downloadModal.addEventListener("click", (e) => {
      if (e.target === downloadModal) closeDownloadModal();
    });
  }

  // 4. App Screenshot Lightbox
  const openLightboxBtn = document.getElementById("openLightboxBtn");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  function closeLightbox() {
    if (lightboxModal) lightboxModal.hidden = true;
  }

  if (openLightboxBtn && lightboxModal) {
    openLightboxBtn.addEventListener("click", () => {
      lightboxModal.hidden = false;
    });
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDownloadModal();
      closeLightbox();
    }
  });
});
