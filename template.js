
const searchInput = document.getElementById("templateSearch");
const categoryFilter = document.getElementById("categoryFilter");
const cards = document.querySelectorAll(".template-card");
const count = document.getElementById("templateCount");

function filterTemplates() {

  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  let visibleCount = 0;

  cards.forEach(function(card) {

    const cardText = card.textContent.toLowerCase();
    const cardCategory = card.dataset.category;

    const matchesSearch = cardText.includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      cardCategory === selectedCategory;

    if (matchesSearch && matchesCategory) {

      card.style.display = "";
      visibleCount++;

    } else {

      card.style.display = "none";

    }

  });

  count.textContent = visibleCount + " Templates Found";
}

searchInput.addEventListener("input", filterTemplates);

categoryFilter.addEventListener("change", filterTemplates);

filterTemplates();


// LEVEL 11 - TEMPLATE PREVIEW SYSTEM

const previewModal = document.getElementById("previewModal");
const previewTitle = document.getElementById("previewTitle");
const previewImage = document.getElementById("previewImage");
const previewDescription = document.getElementById("previewDescription");
const closePreview = document.getElementById("closePreview");

// Add Preview Button to all cards
cards.forEach(function(card) {

  const title = card.querySelector("h3").textContent;
  const image = card.querySelector("img").src;
  const description = card.querySelector("p").textContent;

  const previewButton = document.createElement("button");

  previewButton.textContent = "Preview Website";
  previewButton.className = "preview-button";

  previewButton.style.cssText =
    "margin-top:10px;padding:11px 17px;background:#102f4f;color:white;border:0;border-radius:7px;cursor:pointer;";

  card.querySelector(".card-content").appendChild(previewButton);

  previewButton.addEventListener("click", function() {

    previewTitle.textContent = title;
    previewImage.src = image;
    previewDescription.textContent = description;

    currentImageIndex = templateCards.indexOf(card);
    
    imageCounter.textContent =
  (currentImageIndex + 1) + " / " + templateCards.length;
    
    previewModal.classList.add("active");

  });

});

// Close Preview
closePreview.addEventListener("click", function() {
  previewModal.classList.remove("active");
});

// Close by clicking outside
previewModal.addEventListener("click", function(event) {
  if (event.target === previewModal) {
    previewModal.classList.remove("active");
  }
});

// LEVEL 12 - IMAGE ZOOM

let zoomLevel = 1;

const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");
const zoomReset = document.getElementById("zoomReset");

function updateZoom() {
  previewImage.style.transform = `scale(${zoomLevel})`;
}

zoomIn.addEventListener("click", function() {
  zoomLevel = Math.min(zoomLevel + 0.2, 3);
  updateZoom();
});

zoomOut.addEventListener("click", function() {
  zoomLevel = Math.max(zoomLevel - 0.2, 1);
  updateZoom();
});

zoomReset.addEventListener("click", function() {
  zoomLevel = 1;
  updateZoom();
});

// LEVEL 13 - NEXT / PREVIOUS IMAGE

const templateCards = Array.from(cards);

let currentImageIndex = 0;

const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

const imageLoader = document.getElementById("imageLoader");

const imageCounter = document.getElementById("imageCounter");

function showTemplateImage(index) {
  currentImageIndex =
    (index + templateCards.length) % templateCards.length;

  const card = templateCards[currentImageIndex];

  imageCounter.textContent =
  (currentImageIndex + 1) + " / " + templateCards.length;

  imageLoader.classList.add("active");
  previewImage.style.opacity = "0";

  const newImage = new Image();

  newImage.onload = function() {
    previewTitle.textContent =
      card.querySelector("h3").textContent;

    previewDescription.textContent =
      card.querySelector("p").textContent;

    previewImage.src = newImage.src;

    zoomLevel = 1;
    updateZoom();

    imageLoader.classList.remove("active");
    previewImage.style.opacity = "1";
  };

  newImage.onerror = function() {
    imageLoader.classList.remove("active");
    previewImage.style.opacity = "1";
  };

  newImage.src = card.querySelector("img").src;
}

previousImage.addEventListener("click", function() {
  showTemplateImage(currentImageIndex - 1);
});

nextImage.addEventListener("click", function() {
  showTemplateImage(currentImageIndex + 1);
});

// LEVEL 14 - KEYBOARD CONTROLS

document.addEventListener("keydown", function(event) {

  if (!previewModal.classList.contains("active")) {
    return;
  }

  if (event.key === "ArrowRight") {
    showTemplateImage(currentImageIndex + 1);
  }

  if (event.key === "ArrowLeft") {
    showTemplateImage(currentImageIndex - 1);
  }

  if (event.key === "Escape") {
    previewModal.classList.remove("active");
  }

});

// LEVEL 15 - MOBILE SWIPE CONTROLS

let touchStartX = 0;
let touchEndX = 0;

previewImage.addEventListener("touchstart", function(event) {
  touchStartX = event.changedTouches[0].screenX;
});

previewImage.addEventListener("touchend", function(event) {
  touchEndX = event.changedTouches[0].screenX;

  const swipeDistance = touchEndX - touchStartX;

  if (Math.abs(swipeDistance) < 50) {
    return;
  }

  if (swipeDistance < 0) {
    showTemplateImage(currentImageIndex + 1);
  } else {
    showTemplateImage(currentImageIndex - 1);
  }
});