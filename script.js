
/* =========================================
   NEELAM — WEBSITE CONFIGURATION
========================================= */

const NEELAM = {
  name: "NEELAM",
  phone: "9819950685",
  whatsapp: "9819950685",
  email: "pradeepanchaliya5@gmil.com",
  instagram: "neelam_jewellaries",
  address: "06, Kuber Apartment, Joshi Ali, Old Panvel, Navi Mumbai - 410206, Maharashtra, India",
  maps: "https://maps.app.goo.gl/Ci1QVzinxn2SfwQb9",
  openingHours: "10:00 AM - 8:30 PM",
};


/* =========================================
   LOADING INTRO
========================================= */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader?.classList.add("hidden");
  }, 700);
});


/* =========================================
   FOOTER YEAR
========================================= */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const header = document.getElementById("header");

function updateHeader() {
  header.classList.toggle(
    "scrolled",
    window.scrollY > 50
  );
}

window.addEventListener("scroll", updateHeader, {
  passive: true
});

updateHeader();


/* =========================================
   SCROLL PROGRESS
========================================= */

const progress = document.getElementById("progress");

function updateProgress() {
  const height =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const percentage = height > 0
    ? (window.scrollY / height) * 100
    : 0;

  progress.style.width = percentage + "%";
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

updateProgress();


/* =========================================
   SMOOTH REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px 60px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


/* =========================================
   DESKTOP CURSOR LIGHT
========================================= */

const cursor = document.getElementById("cursorGlow");

if (
  cursor &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !reducedMotion
) {
  let x = 0;
  let y = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener("mousemove", event => {
    x = event.clientX;
    y = event.clientY;
  }, { passive: true });

  function animateCursor() {
    currentX += (x - currentX) * 0.12;
    currentY += (y - currentY) * 0.12;

    cursor.style.left = currentX + "px";
    cursor.style.top = currentY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}


/* =========================================
   HERO PARALLAX
========================================= */

const heroImage = document.querySelector(".hero-image img");

if (
  heroImage &&
  window.matchMedia("(min-width: 900px)").matches &&
  !reducedMotion
) {
  let scheduled = false;

  window.addEventListener("scroll", () => {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      const movement = Math.min(window.scrollY * 0.08, 45);

      heroImage.style.translate = `0 ${movement}px`;

      scheduled = false;
    });
  }, { passive: true });
}


/* =========================================
   WHATSAPP ENQUIRIES
========================================= */

function openWhatsApp(message) {
  const number = NEELAM.whatsapp.replace(/\D/g, "");

  if (!number) {
    alert(
      "WhatsApp number is not configured yet. Please add it in script.js."
    );
    return;
  }

  const url =
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".product-enquire").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;

    openWhatsApp(
      `Hello NEELAM! I am interested in ${product}. Please share its availability, weight and current price.`
    );
  });
});

document.getElementById("whatsappFloat").addEventListener(
  "click",
  event => {
    event.preventDefault();

    openWhatsApp(
      "Hello NEELAM JEWELLERS! I would like to know more about your jewellery collection."
    );
  }
);


/* =========================================
   CONTACT DETAILS
========================================= */

function updateContactDetails() {
  const phone = NEELAM.phone.trim();
  const email = NEELAM.email.trim();
  const instagram = NEELAM.instagram.trim();
  const address = NEELAM.address.trim();

  const addressText = document.getElementById("addressText");
  const addressCard = document.getElementById("addressCard");

  const phoneText = document.getElementById("phoneText");
  const phoneCard = document.getElementById("phoneCard");

  const emailText = document.getElementById("emailText");
  const emailCard = document.getElementById("emailCard");

  const instagramText = document.getElementById("instagramText");
  const instagramCard = document.getElementById("instagramCard");

  // ADDRESS

  addressText.textContent = address || "Shop address coming soon";

  addressCard.href = NEELAM.maps || "#";

  if (!address) {
    addressCard.removeAttribute("target");
  }

  // PHONE

  phoneText.textContent = phone || "Phone number coming soon";

  phoneCard.href = phone
    ? `tel:${phone.replace(/[^\d+]/g, "")}`
    : "#";

  // INSTAGRAM

  let instagramURL = "";

  if (instagram) {
    instagramURL = instagram.startsWith("http")
      ? instagram
      : `https://www.instagram.com/${instagram.replace("@", "")}/`;
  }

  instagramText.textContent = instagram
    ? (instagram.startsWith("http")
        ? new URL(instagram).pathname.replaceAll("/", "")
        : (instagram.startsWith("@") ? instagram : "@" + instagram))
    : "@yourinstagram";

  instagramCard.href = instagramURL || "#";

  // EMAIL

  emailText.textContent = email || "Email coming soon";

  emailCard.href = email
    ? `mailto:${email}`
    : "#";

  // FOOTER SOCIAL LINKS

  document.getElementById("footerInstagram").href =
    instagramURL || "#";

  document.getElementById("footerEmail").href =
    email ? `mailto:${email}` : "#";
}

updateContactDetails();

console.log("NEELAM Fine Jewellery website ready.");


/* =========================================
   NEELAM — CATEGORY PHOTO GALLERIES
========================================= */

(() => {
  const gallery = document.getElementById("categoryGallery");
  const grid = document.getElementById("galleryGrid");
  const title = document.getElementById("galleryTitle");
  const empty = document.getElementById("galleryEmpty");
  const closeBtn = document.getElementById("galleryClose");
  const backBtn = document.getElementById("galleryBack");

  if (!gallery || !grid || !title) return;


  /* CATEGORY CONFIGURATION */

  const categories = {
    necklaces: {
      title: "Necklaces",
      folder: "NECK",
      prefixes: ["NEELAM_NECK"]
    },

    earrings: {
      title: "Earrings",
      folder: "EAR",
      prefixes: ["NEELAM_EAR"]
    },

    rings: {
      title: "Rings",
      folder: "rings",
      prefixes: ["NEELAM_RING"]
    },

    bangles: {
      title: "Bangles",
      folder: "BANGLES",
      prefixes: ["NEELAM_BANGLES", "Neelam_BANGLE"]
    },

    bracelets: {
      title: "Bracelets",
      folder: "bracelet",
      prefixes: ["NEELAM_bracelet"]
    },

    mangalsutra: {
      title: "Mangalsutra & Pendants",
      folder: "mgs pendent",
      prefixes: ["NEELAM_mgs_pendent"]
    },

    /* FIXED SETS COLLECTION */

    sets: {
      title: "Sets",
      folder: "set",
      prefixes: ["NEELAM_SET_.png"],
      startAt: 1,
      count: 9,
      compact: true
    }
  };


  let previousFocus = null;
  let galleryLoadId = 0;


  /* =========================================
     FIND CATEGORY IMAGES
  ========================================= */

  function tryImage(folder, prefix, number, compact = false) {
    const suffixes = compact
      ? [String(number)]
      : [
          String(number).padStart(2, "0"),
          String(number),
          String(number).padStart(3, "0")
        ];

    const extensions = [".png", ".jpg", ".jpeg", ".webp"];

    return new Promise(resolve => {
      const candidates = [];

      suffixes.forEach(suffix => {
        extensions.forEach(ext => {
          candidates.push(
            `images/${folder}/${prefix}${compact ? "" : "_"}${suffix}${ext}`
          );
        });

        // Support existing ring filename patterns.
        candidates.push(
          `images/${folder}/${prefix}_.png${suffix}.png`
        );
      });

      let index = 0;
      const img = new Image();

      img.onload = () => resolve(img);

      img.onerror = () => {
        index++;

        if (index >= candidates.length) {
          return resolve(null);
        }

        img.src = candidates[index];
      };

      img.src = candidates[index];
    });
  }


  /* =========================================
     FULL PHOTO VIEWER
  ========================================= */

  const viewer = document.createElement("div");

  viewer.className = "category-photo-viewer";
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");

  const viewerImg = document.createElement("img");

  const viewerClose = document.createElement("button");

  viewerClose.type = "button";

  viewerClose.setAttribute(
    "aria-label",
    "Close photo preview"
  );

  viewerClose.textContent = "×";

  viewer.append(viewerImg, viewerClose);

  document.body.appendChild(viewer);


  /* =========================================
     NEELAM PY SIGNATURE TRANSITION
  ========================================= */

  const pyTransition = document.createElement("div");

  pyTransition.className = "py-transition";

  pyTransition.innerHTML =
    '<div class="py-transition-content"><strong>Neelam</strong><small>1997</small></div>';

  pyTransition.setAttribute("aria-hidden", "true");

  document.body.appendChild(pyTransition);


  /* =========================================
     CLOSE PHOTO VIEWER
  ========================================= */

  function closeViewer() {
    viewer.classList.remove("is-open");
    viewerImg.removeAttribute("src");
  }


  /* =========================================
     OPEN PHOTO VIEWER
  ========================================= */

  function openViewer(src, alt) {
    viewerImg.src = src;
    viewerImg.alt = alt;

    viewer.classList.add("is-open");

    viewerClose.focus();
  }


  /* =========================================
     OPEN SELECTED CATEGORY
  ========================================= */

  async function openCategory(key) {
    const category = categories[key];

    if (!category) return;

    const currentLoadId = ++galleryLoadId;


    /* PY SIGNATURE OPENING ANIMATION */

    document.body.style.overflow = "hidden";

    pyTransition.classList.remove("is-active");

    void pyTransition.offsetWidth;

    pyTransition.classList.add("is-active");

    await new Promise(resolve => setTimeout(resolve, 760));

    if (currentLoadId !== galleryLoadId) return;

    pyTransition.classList.remove("is-active");


    /* REMEMBER PREVIOUS FOCUS */

    previousFocus = document.activeElement;


    /* UPDATE CATEGORY TITLE */

    title.textContent = category.title;


    /* CLEAR OLD CATEGORY PHOTOS */

    grid.innerHTML = "";

    grid.classList.remove("is-ready");


    /* RESET EMPTY MESSAGE */

    if (empty) {
      empty.hidden = true;
    }


    /* OPEN GALLERY */

    gallery.classList.add("is-open");

    gallery.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeBtn?.focus();


    /* LOAD ONLY SELECTED CATEGORY IMAGES */

    let found = 0;

    const firstNumber = category.startAt || 1;

    const lastNumber = category.count
      ? firstNumber + category.count - 1
      : 60;

    for (
      let number = firstNumber;
      number <= lastNumber;
      number++
    ) {
      let result = null;

      for (const prefix of category.prefixes) {
        result = await tryImage(
          category.folder,
          prefix,
          number,
          !!category.compact
        );

        if (currentLoadId !== galleryLoadId) return;

        if (result) break;
      }

      if (!result) continue;

      found++;


      /* CREATE IMAGE TILE */

      const tile = document.createElement("button");

      tile.type = "button";

      tile.className = "category-gallery-item";

      tile.setAttribute(
        "aria-label",
        `View ${category.title} photo ${number}`
      );


      const img = document.createElement("img");

      img.src = result.src;

      img.alt = `${category.title} ${number}`;

      img.loading = "lazy";


      tile.appendChild(img);


      /* OPEN FULL IMAGE ON CLICK */

      tile.addEventListener("click", () => {
        openViewer(result.src, img.alt);
      });

      grid.appendChild(tile);
    }


    if (currentLoadId !== galleryLoadId) return;


    /* SHOW EMPTY MESSAGE IF NO PHOTOS FOUND */

    if (found === 0 && empty) {
      empty.hidden = false;
    }


    /* SHOW GALLERY GRID */

    requestAnimationFrame(() => {
      if (currentLoadId !== galleryLoadId) return;

      grid.classList.add("is-ready");
    });
  }


  /* =========================================
     CLOSE CATEGORY GALLERY
  ========================================= */

  function closeGallery() {
    galleryLoadId++;

    pyTransition.classList.remove("is-active");

    gallery.classList.remove("is-open");

    gallery.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousFocus && previousFocus.focus) {
      previousFocus.focus();
    }
  }


  /* =========================================
     CATEGORY CARD CLICK EVENTS
  ========================================= */

  document.querySelectorAll("[data-gallery]").forEach(card => {
    card.addEventListener("click", event => {
      event.preventDefault();

      openCategory(card.dataset.gallery);
    });
  });


  /* =========================================
     GALLERY BUTTON EVENTS
  ========================================= */

  closeBtn?.addEventListener("click", closeGallery);

  backBtn?.addEventListener("click", closeGallery);


  /* PHOTO VIEWER CLOSE */

  viewerClose.addEventListener("click", closeViewer);

  viewer.addEventListener("click", event => {
    if (event.target === viewer) {
      closeViewer();
    }
  });


  /* =========================================
     ESCAPE KEY SUPPORT
  ========================================= */

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    if (viewer.classList.contains("is-open")) {
      closeViewer();

    } else if (gallery.classList.contains("is-open")) {
      closeGallery();
    }
  });

})();
