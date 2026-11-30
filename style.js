
// =====================================
// 1. MOBILE NAVBAR
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking navigation link

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}


// =====================================
// 2. LIVE DATE AND TIME
// =====================================

function updateTime() {

    const timeElement = document.getElementById("time");

    if (!timeElement) return;

    const now = new Date();

    timeElement.textContent =
        "◷ " + now.toLocaleString();

}

updateTime();

setInterval(updateTime, 60000);


// =====================================
// 3. CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// =====================================
// 4. TESTIMONIAL SLIDER
// =====================================

const testimonials = [

    {
        quote: "Amazing work! The website looks beautiful and works perfectly on mobile devices.",
        name: "Sarah Johnson"
    },

    {
        quote: "Very professional work. The design is clean, modern and easy to use.",
        name: "Michael Smith"
    },

    {
        quote: "Great communication and an excellent final website. Highly recommended!",
        name: "David Wilson"
    }

];

let currentQuote = 0;


function showQuote() {

    const quoteElement = document.getElementById("quote");

    const nameElement = document.getElementById("clientName");

    if (!quoteElement || !nameElement) return;

    quoteElement.textContent =
        '"' + testimonials[currentQuote].quote + '"';

    nameElement.textContent =
        testimonials[currentQuote].name;

}


// Next testimonial

const nextQuote = document.getElementById("nextQuote");

if (nextQuote) {

    nextQuote.addEventListener("click", function () {

        currentQuote =
            (currentQuote + 1) % testimonials.length;

        showQuote();

    });

}


// Previous testimonial

const prevQuote = document.getElementById("prevQuote");

if (prevQuote) {

    prevQuote.addEventListener("click", function () {

        currentQuote =
            (currentQuote - 1 + testimonials.length) %
            testimonials.length;

        showQuote();

    });

}

showQuote();


// =====================================
// 5. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const message =
            document.getElementById("message").value.trim();

        const formMessage =
            document.getElementById("formMessage");


        // Check empty fields

        if (!name || !email || !subject || !message) {

            formMessage.textContent =
                "Please fill in all fields.";

            return;

        }


        // Validate email

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            return;

        }


        // Prepare email

        const mailSubject =
            encodeURIComponent(subject);

        const mailBody =
            encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage: " + message
            );


        formMessage.textContent =
            "Opening your email application...";


        // Open email application

        window.location.href =
            "mailto:sainidinesh2461@gmail.com?subject=" +
            mailSubject +
            "&body=" +
            mailBody;

    });

}


// =====================================
// 6. WORK EXPERIENCE TABS
// =====================================

const tabButtons =
    document.querySelectorAll(".tab-btn");

const tabContents =
    document.querySelectorAll(".tab-content");


function activateTab(selectedButton) {

    const target =
        selectedButton.getAttribute("data-tab");

    const selectedContent =
        document.getElementById(target);

    if (!selectedContent) return;


    // Remove active class from all buttons

    tabButtons.forEach(function (button) {

        button.classList.remove("active");

        button.setAttribute("aria-selected", "false");

        button.setAttribute("tabindex", "-1");

    });


    // Hide all tab contents

    tabContents.forEach(function (content) {

        content.classList.remove("active");

        content.hidden = true;

    });


    // Activate selected button

    selectedButton.classList.add("active");

    selectedButton.setAttribute("aria-selected", "true");

    selectedButton.setAttribute("tabindex", "0");


    // Show selected content

    selectedContent.classList.add("active");

    selectedContent.hidden = false;

}


// Add click event to tabs

tabButtons.forEach(function (button, index) {

    button.setAttribute("role", "tab");

    button.setAttribute(
        "aria-controls",
        button.getAttribute("data-tab")
    );

    button.setAttribute(
        "aria-selected",
        button.classList.contains("active") ? "true" : "false"
    );

    button.setAttribute(
        "tabindex",
        button.classList.contains("active") ? "0" : "-1"
    );


    button.addEventListener("click", function () {

        activateTab(button);

    });


    // Keyboard navigation

    button.addEventListener("keydown", function (e) {

        let nextIndex = index;

        if (e.key === "ArrowDown" || e.key === "ArrowRight") {

            nextIndex = (index + 1) % tabButtons.length;

        }

        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {

            nextIndex =
                (index - 1 + tabButtons.length) %
                tabButtons.length;

        }

        else if (e.key === "Home") {

            nextIndex = 0;

        }

        else if (e.key === "End") {

            nextIndex = tabButtons.length - 1;

        }

        else {

            return;

        }

        e.preventDefault();

        tabButtons[nextIndex].focus();

        activateTab(tabButtons[nextIndex]);

    });

});


// Initialize first experience tab

if (tabButtons.length > 0) {

    activateTab(
        document.querySelector(".tab-btn.active") || tabButtons[0]
    );

}


// =====================================
// 7. INITIALIZATION COMPLETE
// =====================================

console.log("Portfolio website JavaScript loaded successfully!");

// 8. ABOUT COUNTER ANIMATION
const statCounters = document.querySelectorAll(".stats h3");

function animateCounter(counter) {
    const finalText = counter.textContent.trim();
    const target = Number.parseInt(finalText.replace(/\D/g, ""), 10);
    const suffix = finalText.replace(/[\d\s]/g, "");
    const digits = (finalText.match(/\d+/) || ["0"])[0].length;
    const duration = 1400;
    const startTime = performance.now();

    function updateCounter(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(target * progress);
        counter.textContent = `${String(value).padStart(digits, "0")}${suffix}`;

        if (progress < 1) requestAnimationFrame(updateCounter);
        else counter.textContent = finalText;
    }

    counter.textContent = `${String(0).padStart(digits, "0")}${suffix}`;
    requestAnimationFrame(updateCounter);
}

if (statCounters.length) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statCounters.forEach((counter) => statsObserver.observe(counter));
}

// 9. SKILL PERCENTAGE AND BAR ANIMATION
const skillCards = document.querySelectorAll(".skill");

function animateSkill(skill) {
    const percentage = skill.querySelector("div:first-child span");
    const progressBar = skill.querySelector(".progress span");
    if (!percentage || !progressBar) return;

    const target = Number.parseInt(percentage.textContent, 10);
    const targetWidth = Number.parseFloat(progressBar.style.width) || target;
    const duration = 1200;
    const startTime = performance.now();

    function updateSkill(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(target * easedProgress);

        percentage.textContent = `${currentValue}%`;
        progressBar.style.width = `${targetWidth * easedProgress}%`;

        if (progress < 1) requestAnimationFrame(updateSkill);
        else percentage.textContent = `${target}%`;
    }

    percentage.textContent = "0%";
    progressBar.style.width = "0%";
    requestAnimationFrame(updateSkill);
}

if (skillCards.length) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateSkill(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });

    skillCards.forEach((skill) => skillsObserver.observe(skill));
}
