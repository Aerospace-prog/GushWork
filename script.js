/* ============================================================
   Mangalam HDPE Pipes – JavaScript Interactivity
   Features: Sticky Header, Image Carousel, Zoom, FAQ,
             Mobile Menu, Manufacturing Tabs, Applications Slider
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // ---- DOM References ----
  const navbar = document.getElementById("navbar");
  const stickyHeader = document.getElementById("stickyHeader");
  const hero = document.getElementById("hero");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const mainImage = document.getElementById("mainImage");
  const carouselMain = document.getElementById("carouselMain");
  const zoomLens = document.getElementById("zoomLens");
  const zoomPreview = document.getElementById("zoomPreview");
  const zoomBadge = document.getElementById("zoomIconBadge");
  const arrowLeft = document.getElementById("arrowLeft");
  const arrowRight = document.getElementById("arrowRight");
  const thumbsContainer = document.getElementById("carouselThumbs");
  const faqList = document.getElementById("faqList");

  // ---- Image Data ----
  const images = [
    "assets/images/product-1.png",
    "assets/images/product-2.png",
    "assets/images/product-3.png",
    "assets/images/product-4.png",
    "assets/images/product-5.png",
  ];
  let currentIndex = 0;

  /* ========================================================
     1. STICKY HEADER
     ======================================================== */
  let lastScrollY = 0;

  function handleScroll() {
    const scrollY = window.scrollY;
    const heroBottom = hero.offsetTop + hero.offsetHeight;

    if (scrollY > heroBottom) {
      stickyHeader.classList.add("visible");
    } else {
      stickyHeader.classList.remove("visible");
    }

    if (scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScrollY = scrollY;
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ========================================================
     2. IMAGE CAROUSEL
     ======================================================== */
  function setCarouselImage(index) {
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    currentIndex = index;

    mainImage.style.opacity = "0";
    setTimeout(() => {
      mainImage.src = images[currentIndex];
      mainImage.style.opacity = "1";
    }, 150);

    const thumbs = thumbsContainer.querySelectorAll(".carousel__thumb");
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle("active", i === currentIndex);
    });
  }

  arrowLeft.addEventListener("click", () => setCarouselImage(currentIndex - 1));
  arrowRight.addEventListener("click", () => setCarouselImage(currentIndex + 1));

  thumbsContainer.addEventListener("click", (e) => {
    const thumb = e.target.closest(".carousel__thumb");
    if (thumb) {
      const idx = parseInt(thumb.dataset.index, 10);
      setCarouselImage(idx);
    }
  });

  carouselMain.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setCarouselImage(currentIndex - 1);
    if (e.key === "ArrowRight") setCarouselImage(currentIndex + 1);
  });

  /* ========================================================
     3. ZOOM ON HOVER
     ======================================================== */
  const ZOOM_FACTOR = 3;
  const LENS_SIZE = 120;

  function handleZoom(e) {
    const rect = carouselMain.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    const halfLens = LENS_SIZE / 2;
    const lensX = Math.max(halfLens, Math.min(x, rect.width - halfLens));
    const lensY = Math.max(halfLens, Math.min(y, rect.height - halfLens));

    zoomLens.style.left = lensX - halfLens + "px";
    zoomLens.style.top = lensY - halfLens + "px";

    const bgX = (lensX / rect.width) * 100;
    const bgY = (lensY / rect.height) * 100;

    zoomPreview.style.backgroundImage = `url(${images[currentIndex]})`;
    zoomPreview.style.backgroundPosition = `${bgX}% ${bgY}%`;
    zoomPreview.style.backgroundSize = `${rect.width * ZOOM_FACTOR}px ${rect.height * ZOOM_FACTOR}px`;
  }

  carouselMain.addEventListener("mouseenter", () => {
    if (window.innerWidth > 1024) {
      zoomPreview.classList.add("active");
    }
  });

  carouselMain.addEventListener("mousemove", (e) => {
    if (window.innerWidth > 1024) {
      handleZoom(e);
    }
  });

  carouselMain.addEventListener("mouseleave", () => {
    zoomPreview.classList.remove("active");
  });

  /* ========================================================
     4. FAQ ACCORDION
     ======================================================== */
  if (faqList) {
    faqList.addEventListener("click", (e) => {
      const questionBtn = e.target.closest(".faq-item__question");
      if (!questionBtn) return;

      const faqItem = questionBtn.closest(".faq-item");
      const isActive = faqItem.classList.contains("active");

      faqList.querySelectorAll(".faq-item").forEach((item) => {
        item.classList.remove("active");
        item.querySelector(".faq-item__question").setAttribute("aria-expanded", "false");
      });

      if (!isActive) {
        faqItem.classList.add("active");
        questionBtn.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ========================================================
     5. MOBILE HAMBURGER MENU
     ======================================================== */
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", isOpen.toString());
    });

    navLinks.addEventListener("click", (e) => {
      if (e.target.classList.contains("nav-link")) {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ========================================================
     6. SMOOTH SCROLL for anchor links
     ======================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ========================================================
     7. APPLICATIONS SLIDER (HORIZONTAL SCROLL)
     ======================================================== */
  const appsSlider = document.getElementById("appsSlider");
  const appsPrev = document.getElementById("appsPrev");
  const appsNext = document.getElementById("appsNext");

  if (appsSlider && appsPrev && appsNext) {
    appsPrev.addEventListener("click", () => {
      const scrollAmount = appsSlider.clientWidth > 768 ? 340 : 280;
      appsSlider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });

    appsNext.addEventListener("click", () => {
      const scrollAmount = appsSlider.clientWidth > 768 ? 340 : 280;
      appsSlider.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  }

  /* ========================================================
     8. MANUFACTURING PROCESS TABS
     Switch between manufacturing process steps.
     ======================================================== */
  const mfgTabsContainer = document.getElementById("mfgTabs");

  const mfgData = [
    {
      title: "High-Grade Raw Material Selection",
      desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      bullets: ["PE100 grade material", "Optimal molecular weight distribution"],
    },
    {
      title: "Precision Extrusion Process",
      desc: "Advanced single and twin-screw extruders maintain optimal melt pressure and temperature for uniform pipe wall thickness.",
      bullets: ["Consistent melt flow rate", "Temperature-controlled barrel zones"],
    },
    {
      title: "Controlled Cooling System",
      desc: "Multi-stage spray and immersion cooling ensures dimensional stability and minimizes residual stress in the pipe wall.",
      bullets: ["Gradual temperature reduction", "Stress-free crystallization"],
    },
    {
      title: "Vacuum Sizing Technology",
      desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      bullets: ["Precision diameter control", "Uniform wall thickness"],
    },
    {
      title: "Rigorous Quality Control",
      desc: "Every pipe undergoes comprehensive testing including hydrostatic pressure, dimensional checks, and material analysis.",
      bullets: ["100% pressure testing", "Automated dimensional inspection"],
    },
    {
      title: "Permanent Marking System",
      desc: "Hot-stamping and inkjet systems apply durable identification including size, pressure rating, manufacturing date, and certification marks.",
      bullets: ["Traceable batch coding", "Standards-compliant marking"],
    },
    {
      title: "Automated Cutting",
      desc: "Precision planetary saws deliver clean, square cuts at programmed lengths with minimal material waste.",
      bullets: ["Programmable cut lengths", "Dust-free operation"],
    },
    {
      title: "Professional Packaging",
      desc: "Pipes are bundled, strapped, and palletized for safe transport. Coils are wound on automated winders for consistent packaging.",
      bullets: ["Damage-resistant bundling", "Efficient logistics handling"],
    },
  ];

  if (mfgTabsContainer) {
    const mfgTitle = document.querySelector(".mfg-content__text h3");
    const mfgDesc = document.querySelector(".mfg-content__text p");
    const mfgBullets = document.querySelector(".mfg-bullets");

    mfgTabsContainer.addEventListener("click", (e) => {
      const tab = e.target.closest(".mfg-tab");
      if (!tab) return;

      const index = parseInt(tab.dataset.tab, 10);
      const data = mfgData[index];

      // Update active tab
      mfgTabsContainer.querySelectorAll(".mfg-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      // Update content
      if (mfgTitle) mfgTitle.textContent = data.title;
      if (mfgDesc) mfgDesc.textContent = data.desc;
      if (mfgBullets) {
        mfgBullets.innerHTML = data.bullets
          .map(
            (b) =>
              `<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#3B82F6"/><path d="M7 12l3 3 7-7" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> ${b}</li>`,
          )
          .join("");
      }
    });
  }

  // Initialize — set first image as active
  setCarouselImage(0);

  /* ========================================================
     9. MODALS functionality
     ======================================================== */
  const modalAction1 = document.getElementById("modalAction1");
  const btnAction1 = document.getElementById("btnAction1");
  const closeAction1 = document.getElementById("closeAction1");

  const modalAction2 = document.getElementById("modalAction2");
  const btnAction2 = document.getElementById("btnAction2");
  const btnStickyQuote = document.getElementById("btnStickyQuote");
  const closeAction2 = document.getElementById("closeAction2");

  function openModal(modal) {
    if (modal) modal.classList.add("active");
  }
  function closeModal(modal) {
    if (modal) modal.classList.remove("active");
  }

  if (btnAction1) btnAction1.addEventListener("click", (e) => { e.preventDefault(); openModal(modalAction1); });
  if (closeAction1) closeAction1.addEventListener("click", () => closeModal(modalAction1));

  if (btnAction2) btnAction2.addEventListener("click", (e) => { e.preventDefault(); openModal(modalAction2); });
  if (btnStickyQuote) btnStickyQuote.addEventListener("click", (e) => { e.preventDefault(); openModal(modalAction2); });
  if (closeAction2) closeAction2.addEventListener("click", () => closeModal(modalAction2));

  // Close when clicking directly on the overlay backdrop
  window.addEventListener("click", (e) => {
    if (e.target === modalAction1) closeModal(modalAction1);
    if (e.target === modalAction2) closeModal(modalAction2);
  });
});
