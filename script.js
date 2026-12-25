
const track = document.querySelector(".slider-track");
const cards = document.querySelectorAll(".event-card");
const prevButton = document.getElementById("prevEvent");
const nextButton = document.getElementById("nextEvent");
const dotsContainer = document.getElementById("sliderDots");

let currentIndex = 0;
let startX = 0;

cards.forEach((card, index) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Show event " + (index + 1));

    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider();
    });

    dotsContainer.appendChild(dot);

    card.addEventListener("click", () => {
        if (index !== currentIndex) {
            currentIndex = index;
            updateSlider();
        }
    });
});

function updateSlider() {
    const isMobile = window.innerWidth <= 650;

    const sideDistance = isMobile ? 155 : 230;
    const farDistance = isMobile ? 270 : 390;

    cards.forEach((card, index) => {
        let offset = index - currentIndex;

        if (offset > 2) offset -= 5;
        if (offset < -2) offset += 5;

        let x = 0;
        let scale = 1;
        let rotate = 0;
        let opacity = 1;
        let zIndex = 5;

        if (offset === 1) {
            x = sideDistance;
            scale = 0.78;
            rotate = -18;
            opacity = 0.85;
            zIndex = 4;
        } else if (offset === -1) {
            x = -sideDistance;
            scale = 0.78;
            rotate = 18;
            opacity = 0.85;
            zIndex = 4;
        } else if (offset === 2) {
            x = farDistance;
            scale = 0.58;
            rotate = -28;
            opacity = 0.5;
            zIndex = 3;
        } else if (offset === -2) {
            x = -farDistance;
            scale = 0.58;
            rotate = 28;
            opacity = 0.5;
            zIndex = 3;
        }

        card.style.transform =
            `translateX(calc(-50% + ${x}px)) scale(${scale}) rotateY(${rotate}deg)`;

        card.style.opacity = opacity;
        card.style.zIndex = zIndex;
    });

    const dots = dotsContainer.querySelectorAll("button");

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
    });
}

prevButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + 5) % 5;
    updateSlider();
});

nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % 5;
    updateSlider();
});

// Finger swipe aur mouse drag
track.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
});

track.addEventListener("pointerup", (event) => {
    const difference = event.clientX - startX;

    if (Math.abs(difference) > 50) {
        if (difference < 0) {
            currentIndex = (currentIndex + 1) % 5;
        } else {
            currentIndex = (currentIndex - 1 + 5) % 5;
        }

        updateSlider();
    }
});

window.addEventListener("resize", updateSlider);

let mouseDown = false;
let mouseStartX = 0;

track.addEventListener("mousedown", (e) => {
    mouseDown = true;
    mouseStartX = e.clientX;
});

window.addEventListener("mouseup", (e) => {
    if (!mouseDown) return;

    mouseDown = false;

    const distance = e.clientX - mouseStartX;

    if (Math.abs(distance) > 50) {
        currentIndex = distance < 0
            ? (currentIndex + 1) % 5
            : (currentIndex - 1 + 5) % 5;

        updateSlider();
    }
});

updateSlider();

// ===== CAMPUS CONNECT EVENT DETAILS =====

const eventDetailsData = {

    tech: {
        category: "TECHNOLOGY & INNOVATION",
        title: "Tech & Innovation Summit",
        tagline: "Discover Ideas. Create the Future.",
        description: "Join fellow students for an exciting technology event. Explore modern innovations, learn about emerging technologies and share creative ideas with other students.",
        date: "January 08, 2027",
        time: "9:00 AM – 2:00 PM",
        venue: "Main University Auditorium",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
        highlights: [
            "Technology presentations",
            "Innovation showcase",
            "Student idea sharing"
        ]
    },

    sports: {
        category: "SPORTS & FITNESS",
        title: "Annual Sports Gala",
        tagline: "Play Together. Achieve Together.",
        description: "A fun-filled university sports celebration where students participate in exciting games, team competitions and sporting activities.",
        date: "January 12, 2027",
        time: "8:00 AM – 5:00 PM",
        venue: "University Sports Ground",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
        highlights: [
            "Team sports competitions",
            "Athletic activities",
            "Awards and certificates"
        ]
    },

    culture: {
        category: "CULTURE & CELEBRATION",
        title: "Cultural Fest",
        tagline: "Celebrate Culture. Share Traditions.",
        description: "Experience a colourful celebration of Pakistani culture, traditions, creativity and student talent through performances and cultural activities.",
        date: "January 20, 2027",
        time: "10:00 AM – 6:00 PM",
        venue: "University Open Stage",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",
        highlights: [
            "Cultural performances",
            "Traditional displays",
            "Music and student talent"
        ]
    },

    design: {
        category: "CREATIVITY & LEARNING",
        title: "Creative Design Workshop",
        tagline: "Imagine. Design. Create.",
        description: "A creative learning experience for students interested in design. Explore new ideas, improve creative skills and learn through practical activities.",
        date: "January 25, 2027",
        time: "11:00 AM – 3:00 PM",
        venue: "Computer Science Lab",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",
        highlights: [
            "Creative design activities",
            "Practical learning",
            "Student project showcase"
        ]
    },

    dinner: {
        category: "UNIVERSITY CELEBRATION",
        title: "Annual Dinner Fest",
        tagline: "Celebrate Together. Make Memories.",
        description: "An unforgettable university evening bringing students and faculty together for a celebration filled with delicious food, entertainment and memorable moments.",
        date: "January 30, 2027",
        time: "6:00 PM – 10:00 PM",
        venue: "University Banquet Hall",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
        highlights: [
            "Dinner and networking",
            "Live performances",
            "Awards and celebration"
        ]
    }

};


// ===== OPEN EVENT POPUP =====

const eventModalElement = document.getElementById("eventModal");
const modalCloseButton = document.getElementById("modalClose");

document.querySelectorAll(".event-card").forEach(card => {

    card.addEventListener("click", () => {

        const eventKey = card.dataset.event;
        const event = eventDetailsData[eventKey];

        if (!event) return;

        document.getElementById("modalImage").src = event.image;
        document.getElementById("modalCategory").textContent = event.category;
        document.getElementById("modalTitle").textContent = event.title;
        document.getElementById("modalTagline").textContent = event.tagline;
        document.getElementById("modalDescription").textContent = event.description;
        document.getElementById("modalDate").textContent = event.date;
        document.getElementById("modalTime").textContent = event.time;
        document.getElementById("modalVenue").textContent = event.venue;

        document.getElementById("modalHighlights").innerHTML =
            event.highlights.map(item => `<li>${item}</li>`).join("");

        eventModalElement.classList.add("active");
        document.body.style.overflow = "hidden";

    });

});


// ===== CLOSE EVENT POPUP =====

function closeEventPopup() {
    eventModalElement.classList.remove("active");
    document.body.style.overflow = "";
}

modalCloseButton.addEventListener("click", closeEventPopup);
// Close popup when Register Now is clicked
document.querySelector(".modal-register").addEventListener("click", function() {
    closeEventPopup();
});

eventModalElement.addEventListener("click", (event) => {
    if (event.target === eventModalElement) {
        closeEventPopup();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && eventModalElement.classList.contains("active")) {
        closeEventPopup();
    }
});
// ===== STUDENT REGISTRATION FUNCTIONALITY =====

const registrationForm = document.getElementById("studentRegistrationForm");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value;
    const selectedEvent = document.getElementById("selectedEvent").value;

    alert(
        "Registration Successful!\n\n" +
        "Thank you, " + studentName + "!\n" +
        "Your registration for " + selectedEvent + " has been received.\n\n" +
        "University of Sahiwal - Campus Connect"
    );

    registrationForm.reset();
});
// ===== CONTACT FORM FUNCTIONALITY =====

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value;

    alert(
        "Message Submitted Successfully!\n\n" +
        "Thank you, " + name + "!\n" +
        "Your message has been received.\n\n" +
        "University of Sahiwal - Campus Connect"
    );

    contactForm.reset();
});