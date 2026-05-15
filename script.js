
      // Optional: Auto slide carousel
      const carousel = new bootstrap.Carousel(
        document.getElementById("productCarousel"),
        {
          interval: 2000,
        },
      );

            // Optional: Form submission alert
        document.querySelector('#callbackModal form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Thank you! Our team will call you back shortly.");
        bootstrap.Modal.getInstance(document.getElementById('callbackModal')).hide();
      });

       // Catalogue Form Submit
        document.getElementById('catalogueForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Thank you! Our brochure has been sent to your email.");
            bootstrap.Modal.getInstance(document.getElementById('catalogueModal')).hide();
        });

        // Optional: Close modals properly
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('hidden.bs.modal', function () {
                document.body.classList.remove('modal-open');
            });
        });

      
document.addEventListener('DOMContentLoaded', function () {
    const track = document.getElementById('versatileCards');
    const cards = Array.from(track.children);
    const cardWidth = 344; // card width + gap (320 + 24)
    let currentIndex = 0;

    // Clone cards for infinite loop
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    function moveCarousel() {
        track.style.transition = 'transform 0.6s cubic-bezier(0.32, 0.72, 0, 1)';
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    function nextSlide() {
        currentIndex++;
        moveCarousel();

        if (currentIndex >= cards.length) {
            setTimeout(() => {
                track.style.transition = 'none';
                currentIndex = 0;
                track.style.transform = `translateX(0)`;
            }, 600);
        }
    }

    function prevSlide() {
        if (currentIndex === 0) {
            track.style.transition = 'none';
            currentIndex = cards.length;
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }
        setTimeout(() => {
            currentIndex--;
            track.style.transition = 'transform 0.6s cubic-bezier(0.32, 0.72, 0, 1)';
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }, 10);
    }

    document.querySelector('.versatile-next').addEventListener('click', nextSlide);
    document.querySelector('.versatile-prev').addEventListener('click', prevSlide);
});

  

// Step Data
const steps = [
    { num: 1, name: "Raw Material" },
    { num: 2, name: "Extrusion" },
    { num: 3, name: "Cooling" },
    { num: 4, name: "Sizing" },
    { num: 5, name: "Quality Control" },
    { num: 6, name: "Marking" },
    { num: 7, name: "Cutting" },
    { num: 8, name: "Packaging" }
];

// Image List (Add your actual images)
const images = [
    "images/Image2.png",
    "images/pic1.jpg",
    "images/pic2.jpg",
    "images/pic3.jpg",
    "images/pic4.jpg",
    "images/pic1.jpg",
    "images/pic6.jpg",
    "images/pic7.jpg"
];

let currentStep = 1;

function updateUI() {
    const step = steps[currentStep - 1];
    
    // Update Mobile Button
    document.getElementById('mobileStepNum').textContent = step.num;
    document.getElementById('mobileStepName').textContent = step.name;
    
    // Update Image
    document.getElementById('sliderImage').src = images[currentStep - 1] || images[0];
}

function nextStep() {
    currentStep = currentStep < 8 ? currentStep + 1 : 1;
    updateUI();
}

function prevStep() {
    currentStep = currentStep > 1 ? currentStep - 1 : 8;
    updateUI();
}

// Render Desktop Steps
function renderDesktopSteps() {
    const container = document.getElementById('desktopSteps');
    container.innerHTML = '';
    steps.forEach((step, index) => {
        const div = document.createElement('div');
        div.className = `step-item ${step.num === currentStep ? 'active' : ''}`;
        div.textContent = step.name;
        container.appendChild(div);
    });
}

// Initialize
renderDesktopSteps();
updateUI();



document.addEventListener('DOMContentLoaded', function () {
    const track = document.getElementById('trustedCards');
    const cards = Array.from(track.children);
    const cardWidth = 368; // card width + gap
    let currentIndex = 0;

    // Clone for infinite scroll
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    function moveCarousel() {
        track.style.transition = 'transform 0.6s cubic-bezier(0.32, 0.72, 0, 1)';
        track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }

    function nextSlide() {
        currentIndex++;
        moveCarousel();

        if (currentIndex >= cards.length) {
            setTimeout(() => {
                track.style.transition = 'none';
                currentIndex = 0;
                track.style.transform = 'translateX(0)';
            }, 600);
        }
    }

    function prevSlide() {
        if (currentIndex === 0) {
            track.style.transition = 'none';
            currentIndex = cards.length;
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }
        setTimeout(() => {
            currentIndex--;
            track.style.transition = 'transform 0.6s cubic-bezier(0.32, 0.72, 0, 1)';
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }, 10);
    }

    document.querySelector('.trusted-next').addEventListener('click', nextSlide);
    document.querySelector('.trusted-prev').addEventListener('click', prevSlide);
});

  