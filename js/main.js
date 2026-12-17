// Mobile Navigation Drawer Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Active Nav Link Highlight on Scroll
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 140;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    if (scrollPos >= top && scrollPos < top + height) {
      navItems.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + id);
      });
    }
  });
});

// Project Category Filters
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const cat = card.dataset.category;
      const show = filter === "all" || cat === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Certificate Lightbox Modal
const certModal = document.getElementById("certModal");
const openCertModalBtn = document.getElementById("openCertModalBtn");
const closeCertModalBtn = document.getElementById("closeCertModalBtn");

function closeModal() {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (openCertModalBtn && certModal) {
  openCertModalBtn.addEventListener("click", () => {
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
}

if (closeCertModalBtn) {
  closeCertModalBtn.addEventListener("click", closeModal);
}

if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Copy to Clipboard + Toast Feedback
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

window.copyToClipboard = function (text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label || "Copied!");
    }).catch(() => {
      showToast(text);
    });
  } else {
    showToast(text);
  }
};
