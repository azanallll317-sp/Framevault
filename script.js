
const images = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

// Open image
function openLightbox(index) {
    currentIndex = index;

    lightboxImg.src = images[currentIndex].src;

    lightbox.classList.add("active");
}

// Close image
function closeLightbox() {
    lightbox.classList.remove("active");
}

// Next image
function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImg.src = images[currentIndex].src;
}

// Previous image
function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImg.src = images[currentIndex].src;
}

// Click events
images.forEach((image, index) => {
    image.addEventListener("click", () => {
        openLightbox(index);
    });
});

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", prevImage);

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        prevImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Add active class
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.dataset.filter;

        // Filter images
        galleryItems.forEach((item) => {

            const imageCategory = item.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === imageCategory
            ) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

    });

});
