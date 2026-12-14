// =========================
// MOBILE NAVIGATION MENU
// =========================

const menu = document.getElementById("menu");

const navLinks = document.getElementById("nav-links");


menu.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menu.setAttribute("aria-expanded", isOpen);

    if (isOpen) {

        menu.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        menu.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});


// Close Mobile Menu

document.querySelectorAll("#nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menu.setAttribute("aria-expanded", "false");

        menu.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// =========================
// DARK AND LIGHT MODE
// =========================

const themeBtn = document.getElementById("theme-btn");


// Load Saved Theme

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light-mode");

    themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

}


// Change Theme

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem("theme", "light");

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem("theme", "dark");

    }

});


// =========================
// TYPING TEXT ANIMATION
// =========================

const roles = [

    "Artificial Intelligence",

    "Machine Learning",

    "Generative AI",

    "Software Development",

    "Deep Learning",

    "Agentic AI"

];


const typingElement = document.getElementById("typing");

let roleIndex = 0;

let charIndex = 0;

let isDeleting = false;


function typeText() {

    let currentRole = roles[roleIndex];

    if (isDeleting) {

        charIndex--;

    } else {

        charIndex++;

    }


    typingElement.textContent =
        currentRole.substring(0, charIndex);


    let speed = isDeleting ? 50 : 100;


    if (!isDeleting && charIndex === currentRole.length) {

        isDeleting = true;

        speed = 1500;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }

    setTimeout(typeText, speed);

}


// Check Reduced Motion Preference

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    typingElement.textContent = roles[0];

} else {

    typeText();

}


// =========================
// EMAILJS CONFIGURATION
// =========================

const SERVICE_ID = "service_uyajqbe";

const TEMPLATE_ID = "template_hxytx6v";

const PUBLIC_KEY = "AEtLI3AG5VqgVvrnx";


// =========================
// EMAILJS CONTACT FORM
// =========================

const contactForm = document.getElementById("contact-form");

const sendBtn = document.getElementById("send-btn");

const formStatus = document.getElementById("form-status");


contactForm.addEventListener("submit", async function (event) {

    // Stop Page Refresh

    event.preventDefault();


    // Get Form Values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Validate Form

    if (name === "" || email === "" || message === "") {

        formStatus.textContent =
            "Please fill in all the fields.";

        formStatus.style.color = "#ef4444";

        return;

    }


    // Loading Button

    sendBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    sendBtn.disabled = true;

    formStatus.textContent = "";


    try {

        // Check EmailJS Library

        if (typeof emailjs === "undefined") {

            throw new Error("EmailJS library failed to load.");

        }


        // Initialize EmailJS

        emailjs.init({

            publicKey: PUBLIC_KEY

        });


        // Send Message

        const response = await emailjs.send(

            SERVICE_ID,

            TEMPLATE_ID,

            {

                from_name: name,

                from_email: email,

                message: message

            }

        );


        // Success Message

        formStatus.textContent =
            "Message sent successfully! Thank you for contacting me.";

        formStatus.style.color = "#22c55e";


        // Clear Form

        contactForm.reset();


        console.log("Email sent successfully:", response.status);


    } catch (error) {

        // Error Message

        formStatus.textContent =
            "Failed to send message. Please try again.";

        formStatus.style.color = "#ef4444";


        console.error("EmailJS Error:", error);


    } finally {

        // Restore Send Button

        sendBtn.innerHTML =
            '<i class="fa-solid fa-paper-plane"></i> Send Message';

        sendBtn.disabled = false;

    }

});


// =========================
// BACK TO TOP BUTTON
// =========================

const backTop = document.getElementById("back-top");


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backTop.style.display = "block";

    } else {

        backTop.style.display = "none";

    }

});


backTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"

    });

});


// =========================
// ACTIVE NAVIGATION LINK
// =========================

const sections = document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll("#nav-links a");


function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });


    // Languages section belongs to Education in navigation

    if (currentSection === "languages") {

        currentSection = "education";

    }


    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();