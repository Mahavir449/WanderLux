// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}


// =========================
// HERO SLIDER
// =========================

const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function showNextSlide() {

    if (slides.length === 0) {
        return;
    }

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

if (slides.length > 1) {
    setInterval(showNextSlide, 4000);
}


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
// =========================
// TRIP COST CALCULATOR
// =========================

const tripCalculator = document.getElementById("tripCalculator");
const calculatorResult = document.getElementById("calculatorResult");

if (tripCalculator && calculatorResult) {

    tripCalculator.addEventListener("submit", function (event) {

        event.preventDefault();

        const destination = document.getElementById("destination").value;
        const travellers = Number(document.getElementById("travellers").value);
        const days = Number(document.getElementById("days").value);
        const style = document.getElementById("style").value;

        const destinationRates = {
            bali: 150,
            paris: 220,
            tokyo: 200,
            maldives: 280
        };

        const styleMultipliers = {
            budget: 0.8,
            standard: 1,
            luxury: 1.5
        };

        const destinationNames = {
            bali: "Bali",
            paris: "Paris",
            tokyo: "Tokyo",
            maldives: "Maldives"
        };

        const styleNames = {
            budget: "Budget",
            standard: "Standard",
            luxury: "Luxury"
        };

        if (
            !destination ||
            !style ||
            travellers < 1 ||
            days < 1
        ) {
            calculatorResult.textContent =
                "Please complete all fields using valid values.";

            calculatorResult.classList.add("show", "error");
            return;
        }

        const totalCost =
            destinationRates[destination] *
            travellers *
            days *
            styleMultipliers[style];

        const formattedCost =
            totalCost.toLocaleString("en-AU", {
                style: "currency",
                currency: "AUD",
                maximumFractionDigits: 0
            });

        calculatorResult.classList.remove("error");
        calculatorResult.classList.add("show");

        calculatorResult.innerHTML = `
            Estimated cost for
            <strong>${travellers}</strong>
            traveller${travellers > 1 ? "s" : ""}
            to
            <strong>${destinationNames[destination]}</strong>
            for
            <strong>${days}</strong>
            day${days > 1 ? "s" : ""}:
            <br><br>
            <strong>${formattedCost}</strong>
            –
            ${styleNames[style]} Travel Package
        `;
    });
}
// =========================
// APPOINTMENT FORM
// =========================

const appointmentForm = document.getElementById("appointmentForm");
const appointmentResult = document.getElementById("appointmentResult");

if (appointmentForm && appointmentResult) {

    appointmentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("appointmentName").value.trim();

        const email =
            document.getElementById("appointmentEmail").value.trim();

        const phone =
            document.getElementById("appointmentPhone").value.trim();

        const date =
            document.getElementById("appointmentDate").value;

        const message =
            document.getElementById("appointmentMessage").value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            date === "" ||
            message === ""
        ) {

            appointmentResult.textContent =
                "Please complete all appointment fields.";

            appointmentResult.classList.add("show", "error");

            return;
        }

        if (!emailPattern.test(email)) {

            appointmentResult.textContent =
                "Please enter a valid email address.";

            appointmentResult.classList.add("show", "error");

            return;
        }

        appointmentResult.classList.remove("error");
        appointmentResult.classList.add("show");

        appointmentResult.innerHTML = `
            Thank you, <strong>${name}</strong>.
            Your appointment request for
            <strong>${date}</strong> has been submitted successfully.
        `;

        appointmentForm.reset();
    });
}
// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const contactResult = document.getElementById("contactResult");

if (contactForm && contactResult) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("contactName").value.trim();

        const email =
            document.getElementById("contactEmail").value.trim();

        const subject =
            document.getElementById("contactSubject").value.trim();

        const message =
            document.getElementById("contactMessage").value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            name === "" ||
            email === "" ||
            subject === "" ||
            message === ""
        ) {

            contactResult.textContent =
                "Please complete all contact fields.";

            contactResult.classList.add("show", "error");

            return;
        }


        if (!emailPattern.test(email)) {

            contactResult.textContent =
                "Please enter a valid email address.";

            contactResult.classList.add("show", "error");

            return;
        }


        contactResult.classList.remove("error");
        contactResult.classList.add("show");

        contactResult.textContent =
            "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
    });
}