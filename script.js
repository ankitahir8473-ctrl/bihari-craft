
/* ==================================
   BIHARI CRAFT - COMPLETE JAVASCRIPT
================================== */


/* 1. HAMBURGER MENU */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
  });

  const links = navLinks.querySelectorAll("a");

  links.forEach(function(link) {
    link.addEventListener("click", function() {
      navLinks.classList.remove("active");
    });
  });

}


/* 2. CLIENT INQUIRY FORM - INSTAGRAM DM */

const clientForm = document.getElementById("clientForm");

const instagramURL = "https://ig.me/m/biharicraft";

if (clientForm) {

  clientForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();

    const phone = document.getElementById("clientPhone").value.trim();

    const website = document.getElementById("websiteType").value;

    const budget = document.getElementById("budget").value;

    const features = document.getElementById("features").value.trim();


    // Validate form fields

    if (!name || !phone || !website || !budget || !features) {

      alert("Please fill all fields.");
      return;

    }


    // Validate mobile number

    if (!/^\d{10}$/.test(phone)) {

      alert("Please enter a valid 10-digit mobile number.");
      return;

    }


    // Create inquiry message

    const message = `Hello BIHARI CRAFT!

New Website Inquiry

Name: ${name}

Mobile: ${phone}

Website Type: ${website}

Budget: ${budget}

Requirements:
${features}

Thank you!`;


    // Open Instagram DM

    window.open(instagramURL, "_blank");


    // Copy message for Instagram DM

    if (navigator.clipboard && navigator.clipboard.writeText) {

      navigator.clipboard.writeText(message)

        .then(function() {

          alert("Instagram opened! Message copied. Paste it in DM and send.");

        })

        .catch(function() {

          alert("Instagram opened! Please type your inquiry in DM.");

        });

    } else {

      alert("Instagram opened! Please type your inquiry in DM.");

    }

  });

}


/* 3. CURRENT YEAR IN FOOTER */

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* 4. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
  ".service-card, .project-card, .about, .contact"
);

revealElements.forEach(function(element) {

  element.classList.add("reveal");

});


if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });


  revealElements.forEach(function(element) {

    observer.observe(element);

  });

} else {

  revealElements.forEach(function(element) {

    element.classList.add("show");

  });

}


/* ==================================
   BIHARI CRAFT JAVASCRIPT COMPLETED
================================== */

