document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       MOBILE MENU
    ========================================= */

    const menu = document.querySelector(".menu");
    const links = document.querySelector(".links");

    if (menu && links) {

        menu.addEventListener("click", () => {

            const active = links.classList.toggle("nav-active");

            menu.textContent = active ? "✕" : "☰";

            menu.setAttribute(
                "aria-expanded",
                active
            );

        });

        links.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                links.classList.remove("nav-active");

                menu.textContent = "☰";

                menu.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =========================================
       ACTIVE NAVIGATION
    ========================================= */

    const currentPage =
        location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".links a").forEach(link => {

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }

    });


    /* =========================================
       SCROLL REVEAL
    ========================================= */

    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    document.querySelectorAll(".reveal").forEach(element => {

        revealObserver.observe(element);

    });


    /* =========================================
       CURRENT YEAR
    ========================================= */

    document.querySelectorAll("[data-year]").forEach(element => {

        element.textContent =
            new Date().getFullYear();

    });


    /* =========================================
       HOME HERO TAG
    ========================================= */

    const heroTag =
        document.querySelector(".hero-tag");

    if (heroTag) {

        let startTime = performance.now();

        let mouseX = 0;
        let mouseY = 0;

        let currentX = 0;
        let currentY = 0;


        document.addEventListener("mousemove", event => {

            mouseX =
                (event.clientX / window.innerWidth - 0.5) * 2;

            mouseY =
                (event.clientY / window.innerHeight - 0.5) * 2;

        });


        function floatTag(time) {

            const elapsed =
                (time - startTime) / 1000;


            const floatY =
                Math.sin(elapsed * 1.5) * 7;

            const floatX =
                Math.cos(elapsed * 1.1) * 3;


            const targetX =
                floatX + mouseX * 4;

            const targetY =
                floatY + mouseY * 3;


            currentX +=
                (targetX - currentX) * 0.05;

            currentY +=
                (targetY - currentY) * 0.05;


            const rotation =
                Math.sin(elapsed * 1.3) * 1.5;


            heroTag.style.transform =
                `translate3d(${currentX}px, ${currentY}px, 0)
                 rotate(${rotation}deg)`;


            requestAnimationFrame(floatTag);

        }

        requestAnimationFrame(floatTag);

    }


    /* =========================================
       PARTICLE SYSTEM
       OWNER + ABOUT ME
    ========================================= */

    function createParticles(container) {

        if (!container) return;


        container.innerHTML = "";


        const particleCount =
            window.innerWidth <= 600 ? 25 : 55;


        for (let i = 0; i < particleCount; i++) {

            const particle =
                document.createElement("span");


            particle.className = "particle";


            const size =
                Math.random() * 3 + 1;


            const left =
                Math.random() * 100;

            const top =
                Math.random() * 100;


            const duration =
                Math.random() * 8 + 8;


            const delay =
                Math.random() * -10;


            particle.style.width =
                `${size}px`;

            particle.style.height =
                `${size}px`;

            particle.style.left =
                `${left}%`;

            particle.style.top =
                `${top}%`;

            particle.style.opacity =
                `${Math.random() * 0.65 + 0.2}`;


            particle.style.animation =
                `particleFloat ${duration}s ease-in-out ${delay}s infinite alternate`;


            container.appendChild(particle);

        }

    }


    /* =========================================
       INITIALISE PARTICLES
    ========================================= */

    const ownerParticles =
        document.querySelector("#particles-container");

    createParticles(ownerParticles);


    /* =========================================
       ABOUT ME PARTICLES
    ========================================= */

    const aboutParticles =
        document.querySelector("#about-particles");

    createParticles(aboutParticles);


    /* =========================================
       MOUSE INTERACTION
       OWNER SECTION
    ========================================= */

    const ownerSection =
        document.querySelector(".owner-section");


    if (ownerSection) {

        const ownerBackground =
            ownerSection.querySelector(".gradient-background");

        const ownerImage =
            ownerSection.querySelector(".arch-frame");


        ownerSection.addEventListener("mousemove", event => {

            const rect =
                ownerSection.getBoundingClientRect();


            const x =
                (event.clientX - rect.left) / rect.width;

            const y =
                (event.clientY - rect.top) / rect.height;


            const moveX =
                (x - 0.5) * 25;

            const moveY =
                (y - 0.5) * 25;


            /* Background movement */

            if (ownerBackground) {

                ownerBackground.style.transform =
                    `translate(${moveX * 0.25}px,
                               ${moveY * 0.25}px)
                     scale(1.02)`;

            }


            /* Owner image movement */

            if (ownerImage) {

                ownerImage.style.transform =
                    `translate(${moveX * 0.12}px,
                               ${moveY * 0.12}px)`;

            }

        });


        ownerSection.addEventListener("mouseleave", () => {

            if (ownerBackground) {

                ownerBackground.style.transform =
                    "translate(0,0) scale(1)";

            }


            if (ownerImage) {

                ownerImage.style.transform =
                    "translate(0,0)";

            }

        });

    }


    /* =========================================
       MOUSE INTERACTION
       ABOUT ME
    ========================================= */

    const aboutSection =
        document.querySelector(".about-interactive");


    if (aboutSection) {

        const aboutBackground =
            aboutSection.querySelector(".gradient-background");


        const aboutImage =
            aboutSection.querySelector(".about-photo-frame");


        aboutSection.addEventListener("mousemove", event => {

            const rect =
                aboutSection.getBoundingClientRect();


            const x =
                (event.clientX - rect.left) / rect.width;

            const y =
                (event.clientY - rect.top) / rect.height;


            const moveX =
                (x - 0.5) * 25;

            const moveY =
                (y - 0.5) * 25;


            if (aboutBackground) {

                aboutBackground.style.transform =
                    `translate(${moveX * 0.25}px,
                               ${moveY * 0.25}px)
                     scale(1.02)`;

            }


            if (aboutImage) {

                aboutImage.style.transform =
                    `translate(${moveX * 0.10}px,
                               ${moveY * 0.10}px)`;

            }

        });


        aboutSection.addEventListener("mouseleave", () => {

            if (aboutBackground) {

                aboutBackground.style.transform =
                    "translate(0,0) scale(1)";

            }


            if (aboutImage) {

                aboutImage.style.transform =
                    "translate(0,0)";

            }

        });

    }

});