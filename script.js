
// ==================================
// BIHARI CRAFT - COMPLETE JAVASCRIPT
// ==================================


// 1. HAMBURGER MENU

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
  });

  // Close menu after clicking a link
  const links = navLinks.querySelectorAll("a");

  links.forEach(function(link) {
    link.addEventListener("click", function() {
      navLinks.classList.remove("active");
    });
  });

}


// 2. CLIENT INQUIRY FORM

const clientForm = document.getElementById("clientForm");

// Replace with a guardian-approved business WhatsApp number
const businessNumber = "+91 8863870488";

if (clientForm) {

  clientForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("clientName").value.trim();

    const phone = document.getElementById("clientPhone").value.trim();

    const website = document.getElementById("websiteType").value;

    const budget = document.getElementById("budget").value;

    const features = document.getElementById("features").value.trim();


    // Check empty fields
    if (!name || !phone || !website || !budget || !features) {
      alert("Please fill all fields.");
      return;
    }


    // Check mobile number format
    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }


    // Check approved business number
    if (businessNumber === "+91 8863870488") {
      alert("WhatsApp business number is not configured yet.");
      return;
    }


    // Create WhatsApp message
    const message = `
Hello BIHARI CRAFT!

New Website Inquiry

Name: ${name}

Mobile: ${phone}

Website Type: ${website}

Budget: ${budget}

Requirements: ${features}

Thank you!
    `;


    // Create WhatsApp URL
    const whatsappURL =
      "https://wa.me/" +
      businessNumber +
      "?text=" +
      encodeURIComponent(message);


    // Open WhatsApp
    window.open(whatsappURL, "_blank");

  });

}


// 3. CURRENT YEAR IN FOOTER

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ==================================
// JAVASCRIPT COMPLETED
// BIHARI CRAFT
// ==================================


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".service-card, .project-card, .about, .contact"
);

revealElements.forEach(function(element) {
  element.classList.add("reveal");
});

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
