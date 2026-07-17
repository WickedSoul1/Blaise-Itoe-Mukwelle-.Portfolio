/*=========================================
    CONTACT FORM VALIDATION
=========================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const messageInput = document.getElementById("message");
    const formMessage = document.getElementById("formMessage");

    // Validate while typing
    [nameInput, emailInput, phoneInput, messageInput].forEach(input => {

        input.addEventListener("input", () => {

            input.style.borderColor = "#dbe4ef";

            formMessage.textContent = "";

        });

    });

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();

        // Check empty fields
        if (!name || !email || !phone || !message) {

            showError("Please fill in all fields.");

            return;

        }

        // Email validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            emailInput.style.borderColor = "red";

            showError("Please enter a valid email address.");

            return;

        }

        // Phone validation
        const phonePattern = /^\d+$/;

        if (!phonePattern.test(phone)) {

            phoneInput.style.borderColor = "red";

            showError("Phone number must contain digits only.");

            return;

        }

        // Success
        formMessage.className = "success";
        formMessage.textContent =
            "✅ Message sent successfully!";

        contactForm.reset();

    });

    function showError(message) {

        formMessage.className = "error";
        formMessage.textContent = message;

    }

}