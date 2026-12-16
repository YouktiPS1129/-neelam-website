
/* =========================================
   NEELAM — WEBSITE CONFIGURATION
   EDIT YOUR BUSINESS DETAILS HERE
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
      "Hello NEELAM! I would like to know more about your jewellery collection."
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
