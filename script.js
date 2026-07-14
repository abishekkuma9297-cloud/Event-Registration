/* ==========================================================
   COLLEGE EVENT REGISTRATION WEBSITE
   script.js
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================================
      DOM ELEMENTS
    ==========================================================*/

    const header = document.querySelector("header");
    const navLinks = document.querySelectorAll(".nav-links a");
    const menuBtn = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-links");
    const scrollTopBtn = document.getElementById("scrollTop");
    const registerForm = document.getElementById("registrationForm");
    const popup = document.getElementById("successPopup");
    const closePopup = document.getElementById("closePopup");
    const footerYear = document.getElementById("year");



    /*==========================================================
      STICKY NAVIGATION
    ==========================================================*/

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });



    /*==========================================================
      MOBILE MENU
    ==========================================================*/

    if (menuBtn && navMenu) {

        menuBtn.addEventListener("click", () => {

            navMenu.classList.toggle("active");
            menuBtn.classList.toggle("active");

        });

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");
                menuBtn.classList.remove("active");

            });

        });

    }



    /*==========================================================
      SMOOTH SCROLL
    ==========================================================*/

    navLinks.forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const targetID = this.getAttribute("href");

            if (targetID.startsWith("#")) {

                e.preventDefault();

                const target = document.querySelector(targetID);

                if (target) {

                    window.scrollTo({

                        top: target.offsetTop - 70,
                        behavior: "smooth"

                    });

                }

            }

        });

    });



    /*==========================================================
      COUNTDOWN TIMER
    ==========================================================*/

    const countdown = document.getElementById("countdown");

    if (countdown) {

        // Change Event Date Here
        const eventDate = new Date("December 15, 2026 09:00:00").getTime();

        const timer = setInterval(() => {

            const now = new Date().getTime();

            const distance = eventDate - now;

            if (distance <= 0) {

                clearInterval(timer);

                countdown.innerHTML =
                    "<h3>🎉 Event Started!</h3>";

                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));

            const hours = Math.floor(
                (distance % (1000 * 60 * 60 * 24)) /
                (1000 * 60 * 60)
            );

            const minutes = Math.floor(
                (distance % (1000 * 60 * 60)) /
                (1000 * 60)
            );

            const seconds = Math.floor(
                (distance % (1000 * 60)) /
                1000
            );

            countdown.innerHTML = `

                <div class="time-box">
                    <h2>${days}</h2>
                    <span>Days</span>
                </div>

                <div class="time-box">
                    <h2>${hours}</h2>
                    <span>Hours</span>
                </div>

                <div class="time-box">
                    <h2>${minutes}</h2>
                    <span>Minutes</span>
                </div>

                <div class="time-box">
                    <h2>${seconds}</h2>
                    <span>Seconds</span>
                </div>

            `;

        }, 1000);

    }



    /*==========================================================
      FORM VALIDATION
    ==========================================================*/

    if (registerForm) {

        registerForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const name =
                document.getElementById("name");

            const id =
                document.getElementById("studentId");

            const email =
                document.getElementById("email");

            const phone =
                document.getElementById("phone");

            const session =
                document.getElementById("session");

            let valid = true;



            function error(input, message) {

                valid = false;

                input.classList.add("error");

                const small =
                    input.nextElementSibling;

                if (small) {

                    small.innerText = message;

                }

            }



            function success(input) {

                input.classList.remove("error");

                const small =
                    input.nextElementSibling;

                if (small) {

                    small.innerText = "";

                }

            }



            if (name.value.trim() === "") {

                error(name, "Enter your name");

            } else {

                success(name);

            }



            if (id.value.trim() === "") {

                error(id, "Enter Student ID");

            } else {

                success(id);

            }



            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email.value)) {

                error(email, "Valid email required");

            } else {

                success(email);

            }



            const phonePattern =
                /^[6-9]\d{9}$/;

            if (!phonePattern.test(phone.value)) {

                error(phone, "Enter valid phone number");

            } else {

                success(phone);

            }



            if (session.value === "") {

                error(session, "Select a session");

            } else {

                success(session);

            }



            if (valid) {

                registerForm.reset();

                showPopup();

            }

        });

    }



    /*==========================================================
      SUCCESS POPUP
    ==========================================================*/

    function showPopup() {

        if (popup) {

            popup.classList.add("show");

        }

    }

    if (closePopup) {

        closePopup.addEventListener("click", () => {

            popup.classList.remove("show");

        });

    }

    window.addEventListener("click", (e) => {

        if (e.target === popup) {

            popup.classList.remove("show");

        }

    });



    /*==========================================================
      SCROLL ANIMATIONS
    ==========================================================*/

    const revealElements =
        document.querySelectorAll(".reveal");

    function revealOnScroll() {

        const trigger =
            window.innerHeight * 0.85;

        revealElements.forEach(el => {

            const top =
                el.getBoundingClientRect().top;

            if (top < trigger) {

                el.classList.add("active");

            }

        });

    }

    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);



    /*==========================================================
      SCROLL TO TOP BUTTON
    ==========================================================*/

    if (scrollTopBtn) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                scrollTopBtn.classList.add("show");

            } else {

                scrollTopBtn.classList.remove("show");

            }

        });

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        });

    }



    /*==========================================================
      DYNAMIC FOOTER YEAR
    ==========================================================*/

    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }

});