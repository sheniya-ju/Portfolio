// ================== EMAILJS INITIALIZATION ==================
emailjs.init("1IC6BmdFt76lMx22x"); // replace with your EmailJS public key

// ================== CONTACT FORM ==================
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Collect form data
    const templateParams = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        subject: document.querySelector("#subject")
            ? document.querySelector("#subject").value
            : "New Message",
        message: document.querySelector("#message").value,
    };

    // Send email using EmailJS
    emailjs.send("service_2swi6km", "template_e6vnzvi", templateParams)
        .then(() => {
            alert("✅ Thank you for contacting me! I’ll get back to you soon.");
            contactForm.reset();
        })
        .catch((error) => {
            console.error("Error sending email:", error);
            alert("❌ Failed to send email. Please try again.");
        });
});

// ================== HAMBURGER MENU ==================
const menuToggle = document.getElementById("mobile-menu");
const navMenu = document.querySelector("header ul");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active"); // show/hide nav
    menuToggle.classList.toggle("open"); // animate bars
});

// Close menu when a link is clicked (for mobile UX)
document.querySelectorAll("header ul li a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("open");
    });
});
