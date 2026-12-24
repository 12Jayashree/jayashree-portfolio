
document.addEventListener("DOMContentLoaded", function () {

    // 1. Smooth Scrolling Navigation

    const navLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // 2. Scroll Reveal Animation

    const revealElements = document.querySelectorAll(
        "section:not(.hero), .project-card, .skill-card, .certificate-card, .achievement-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("show");
        });

    }


    // 3. Dynamic Footer Year

    const footerText = document.querySelector("footer p");

    if (footerText) {

        footerText.textContent =
            "© " + new Date().getFullYear() +
            " Jayashree P O. All Rights Reserved.";

    }


    // 4. Profile Image Fallback

    const profileImage = document.querySelector(
        ".profile-circle img"
    );

    if (profileImage) {

        profileImage.addEventListener("error", function () {

            this.style.display = "none";

            this.parentElement.textContent = "JP";

            this.parentElement.style.display = "flex";

            this.parentElement.style.alignItems = "center";

            this.parentElement.style.justifyContent = "center";

            this.parentElement.style.fontSize = "65px";

            this.parentElement.style.fontWeight = "bold";

            this.parentElement.style.color = "#17233F";

        });

    }


    // 5. Console Message

    console.log("Welcome to Jayashree's Portfolio!");

});
