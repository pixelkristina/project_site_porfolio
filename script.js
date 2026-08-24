document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================
       HELPERS
    ========================================================= */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isDesktop = window.matchMedia(
        "(min-width: 901px)"
    ).matches;

    const clamp = (value, min, max) =>
        Math.min(Math.max(value, min), max);


    /* =========================================================
       01. HERO — CINEMATIC INTRO
    ========================================================= */

    const hero = document.querySelector(".hero");
    const heroPerson = document.querySelector(".hero-person");
    const heroWeb = document.querySelector(".hero-word-web");
    const heroDeveloper = document.querySelector(".hero-word-developer");

    const heroNotes = document.querySelectorAll(".hero-note");
    const heroGuides = document.querySelectorAll(".hero-guide");

    const heroStatus = document.querySelector(".hero-status");
    const heroProjectLink = document.querySelector(".hero-project-link");


    if (hero && !reduceMotion) {

        /*
         * Сначала задаём стартовое состояние.
         * Потом requestAnimationFrame запускает появление.
         */

        if (heroPerson) {
            heroPerson.style.opacity = "0";
            heroPerson.style.filter = "blur(10px)";
        }

        if (heroWeb) {
            heroWeb.style.opacity = "0";
        }

        if (heroDeveloper) {
            heroDeveloper.style.opacity = "0";
        }

        heroNotes.forEach(note => {
            note.style.opacity = "0";
        });

        heroGuides.forEach(guide => {
            guide.style.opacity = "0";
            guide.style.transform += " scaleX(0)";
            guide.style.transformOrigin = "left center";
        });

        if (heroStatus) {
            heroStatus.style.opacity = "0";
        }

        if (heroProjectLink) {
            heroProjectLink.style.opacity = "0";
        }


        /*
         * ВАЖНО:
         * translateX(-50%) у hero-person оставляем CSS.
         * Поэтому JS НЕ трогает transform фотографии.
         */

        requestAnimationFrame(() => {

            /* WEB появляется первым */

            setTimeout(() => {

                if (!heroWeb) return;

                heroWeb.style.transition =
                    "opacity 1.2s cubic-bezier(.16,1,.3,1)";

                heroWeb.style.opacity = "1";

            }, 120);


            /* Затем появляется фотография */

            setTimeout(() => {

                if (!heroPerson) return;

                heroPerson.style.transition =
                    "opacity 1.3s cubic-bezier(.16,1,.3,1)," +
                    "filter 1.6s cubic-bezier(.16,1,.3,1)";

                heroPerson.style.opacity = "1";
                heroPerson.style.filter = "blur(0px)";

            }, 300);


            /* DEVELOPER появляется после фотографии */

            setTimeout(() => {

                if (!heroDeveloper) return;

                heroDeveloper.style.transition =
                    "opacity 1.1s cubic-bezier(.16,1,.3,1)";

                heroDeveloper.style.opacity = "1";

            }, 520);


            /* Технические линии */

            setTimeout(() => {

                heroGuides.forEach((guide, index) => {

                    guide.style.transition =
                        `opacity .8s ease ${index * 90}ms`;

                    guide.style.opacity = ".42";

                });

            }, 650);


            /* Подписи вокруг */

            heroNotes.forEach((note, index) => {

                setTimeout(() => {

                    note.style.transition =
                        "opacity .8s cubic-bezier(.16,1,.3,1)";

                    note.style.opacity = "1";

                }, 720 + index * 100);

            });


            /* CTA */

            setTimeout(() => {

                if (heroProjectLink) {

                    heroProjectLink.style.transition =
                        "opacity .8s ease";

                    heroProjectLink.style.opacity = "1";

                }

                if (heroStatus) {

                    heroStatus.style.transition =
                        "opacity .8s ease";

                    heroStatus.style.opacity = "1";

                }

            }, 1200);

        });
    }


    /* =========================================================
       02. HERO — VERY SOFT MOUSE PARALLAX
    ========================================================= */

    /*
     * Саму фотографию специально НЕ двигаем.
     *
     * Двигаются:
     * WEB
     * DEVELOPER
     * подписи
     * линии
     *
     * Поэтому человек остаётся визуальным якорем.
     */

    if (hero && isDesktop && !reduceMotion) {

        let targetX = 0;
        let targetY = 0;

        let currentX = 0;
        let currentY = 0;


        hero.addEventListener("mousemove", event => {

            const rect = hero.getBoundingClientRect();

            const mouseX =
                (event.clientX - rect.left) / rect.width;

            const mouseY =
                (event.clientY - rect.top) / rect.height;


            targetX = clamp(
                (mouseX - 0.5) * 2,
                -1,
                1
            );

            targetY = clamp(
                (mouseY - 0.5) * 2,
                -1,
                1
            );

        });


        hero.addEventListener("mouseleave", () => {

            targetX = 0;
            targetY = 0;

        });


        function animateHero() {

            /*
             * Интерполяция делает движение инертным.
             * Никаких резких прыжков за курсором.
             */

            currentX += (targetX - currentX) * 0.045;
            currentY += (targetY - currentY) * 0.045;


            /* WEB — самый дальний слой */

            if (heroWeb) {

                heroWeb.style.translate =
                    `${currentX * -8}px ${currentY * -5}px`;

            }


            /* DEVELOPER — передний слой */

            if (heroDeveloper) {

                heroDeveloper.style.translate =
                    `${currentX * 11}px ${currentY * 6}px`;

            }


            /* Подписи двигаются с разной глубиной */

            heroNotes.forEach((note, index) => {

                const depth =
                    3 + (index % 3) * 2;

                note.style.translate =
                    `${currentX * depth}px ${currentY * depth}px`;

            });


            /* Линии почти неподвижны */

            heroGuides.forEach((guide, index) => {

                const depth =
                    2 + index * 0.5;

                guide.style.translate =
                    `${currentX * depth}px ${currentY * depth}px`;

            });


            requestAnimationFrame(animateHero);

        }

        animateHero();

    }


    /* =========================================================
       03. HERO — SCROLL DEPTH
    ========================================================= */

    /*
     * Когда начинаем скроллить вниз,
     * фоновые элементы расходятся по глубине.
     *
     * Фотография снова остаётся почти неподвижной.
     */

    if (hero && !reduceMotion) {

        let ticking = false;

        window.addEventListener("scroll", () => {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(() => {

                const heroHeight = hero.offsetHeight;

                const progress = clamp(
                    window.scrollY / heroHeight,
                    0,
                    1
                );


                if (heroWeb) {

                    heroWeb.style.marginTop =
                        `${progress * -32}px`;

                }


                if (heroDeveloper) {

                    heroDeveloper.style.marginBottom =
                        `${progress * -18}px`;

                }


                heroNotes.forEach((note, index) => {

                    const direction =
                        index % 2 === 0 ? -1 : 1;

                    note.style.marginTop =
                        `${progress * 12 * direction}px`;

                });


                ticking = false;

            });

        });

    }


    /* =========================================================
       04. SECTION REVEAL
    ========================================================= */

    /*
     * Все большие элементы появляются,
     * когда входят в viewport.
     */

    const revealElements = document.querySelectorAll(`
        .section-header,
        .project,
        .service,
        .skills-list,
        .skill-details,
        .about-visual,
        .about-content,
        .contact-title,
        .contact-description,
        .contact-actions
    `);


    if (!reduceMotion) {

        revealElements.forEach(element => {

            element.style.opacity = "0";
            element.style.transform = "translateY(42px)";

            element.style.transition =
                "opacity 1s cubic-bezier(.16,1,.3,1)," +
                "transform 1s cubic-bezier(.16,1,.3,1)";

        });


        const revealObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    revealObserver.unobserve(
                        entry.target
                    );

                });

            }, {
                threshold: 0.12,
                rootMargin: "0px 0px -60px 0px"
            });


        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    /* =========================================================
       05. PROJECT IMAGE — SOFT DEPTH
    ========================================================= */

    const projects =
        document.querySelectorAll(".project");


    if (isDesktop && !reduceMotion) {

        projects.forEach(project => {

            const preview =
                project.querySelector(".project-preview");

            const image =
                project.querySelector(".project-image");


            if (!preview || !image) return;


            preview.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        preview.getBoundingClientRect();

                    const x =
                        (event.clientX - rect.left)
                        / rect.width - 0.5;

                    const y =
                        (event.clientY - rect.top)
                        / rect.height - 0.5;


                    image.style.transition =
                        "transform .18s ease-out";


                    image.style.transform = `
                        translate3d(
                            ${x * 10}px,
                            ${y * 7}px,
                            0
                        )
                        rotateX(${y * -2}deg)
                        rotateY(${x * 2.5}deg)
                        scale(1.015)
                    `;

                }
            );


            preview.addEventListener(
                "mouseleave",
                () => {

                    image.style.transition =
                        "transform .8s cubic-bezier(.16,1,.3,1)";

                    image.style.transform =
                        "translate3d(0,0,0) rotateX(0) rotateY(0) scale(1)";

                }
            );

        });

    }


    /* =========================================================
       06. SERVICES — CURSOR ACCENT
    ========================================================= */

    const services =
        document.querySelectorAll(".service");


    if (isDesktop && !reduceMotion) {

        services.forEach(service => {

            service.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        service.getBoundingClientRect();

                    const x =
                        event.clientX - rect.left;


                    service.style.setProperty(
                        "--mouse-x",
                        `${x}px`
                    );

                }
            );

        });

    }


    /* =========================================================
       07. SKILLS
    ========================================================= */


const skills = document.querySelectorAll(".skill");

const skillTitle =
    document.querySelector(".skill-details-title");

const skillDescription =
    document.querySelector(".skill-details-description");


const skillContent = {

    html: {
        title: "HTML5",
        description:
            "Семантическая разметка страниц, формы, структура контента и подготовка интерфейса к дальнейшей разработке."
    },

    css: {
        title: "CSS3",
        description:
            "Адаптивная верстка, Flexbox, Grid, сложные композиции, состояния элементов и анимации интерфейса."
    },

    javascript: {
        title: "JAVASCRIPT",
        description:
            "Интерактивные интерфейсы, работа с DOM, событиями, состояниями, формами и динамическим контентом."
    },

    python: {
        title: "PYTHON",
        description:
            "Работа с серверной частью, обработкой данных и логикой веб-проектов."
    },

    mysql: {
        title: "MYSQL",
        description:
            "Работа с базами данных: хранение, получение, изменение и организация данных для веб-сервисов."
    },

    api: {
        title: "API",
        description:
            "Связываю веб-продукты с внешними сервисами и данными. Работала с Telegram Bot API и интеграцией ИИ."
    },

    git: {
        title: "GIT",
        description:
            "Контроль версий, история изменений проекта и работа с кодом через репозитории."
    },

    figma: {
        title: "FIGMA",
        description:
            "Проектирование веб-интерфейсов, компоненты, Auto Layout и подготовка макетов к разработке."
    }

};


skills.forEach(skill => {

    skill.addEventListener("click", () => {

        const skillKey = skill.dataset.skill;
        const content = skillContent[skillKey];

        if (!content) return;


        /* -----------------------------------------
           ACTIVE BUTTON
        ----------------------------------------- */

        skills.forEach(item => {
            item.classList.remove("active");
        });

        skill.classList.add("active");


        /* -----------------------------------------
           TEXT OUT
        ----------------------------------------- */

        skillTitle.style.opacity = "0";
        skillDescription.style.opacity = "0";

        skillTitle.style.transform =
            "translateY(10px)";

        skillDescription.style.transform =
            "translateY(10px)";


        /* -----------------------------------------
           CHANGE CONTENT
        ----------------------------------------- */

        setTimeout(() => {

            skillTitle.textContent =
                content.title;

            skillDescription.textContent =
                content.description;


            /* -----------------------------------------
               TEXT IN
            ----------------------------------------- */

            skillTitle.style.opacity = "1";
            skillDescription.style.opacity = "1";

            skillTitle.style.transform =
                "translateY(0)";

            skillDescription.style.transform =
                "translateY(0)";

        }, 180);

    });

});


    /* =========================================================
       08. ABOUT ORBIT — CURSOR REACTION
    ========================================================= */

    const aboutVisual =
        document.querySelector(".about-visual");

    const orbit =
        document.querySelector(".code-orbit");


    if (
        aboutVisual &&
        orbit &&
        isDesktop &&
        !reduceMotion
    ) {

        aboutVisual.addEventListener(
            "mousemove",
            event => {

                const rect =
                    aboutVisual.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left)
                    / rect.width - 0.5;

                const y =
                    (event.clientY - rect.top)
                    / rect.height - 0.5;


                orbit.style.transition =
                    "transform .25s ease-out";

                orbit.style.transform = `
                    rotateX(${7 - y * 8}deg)
                    rotateY(${-7 + x * 8}deg)
                `;

            }
        );


        aboutVisual.addEventListener(
            "mouseleave",
            () => {

                orbit.style.transition =
                    "transform 1s cubic-bezier(.16,1,.3,1)";

                orbit.style.transform =
                    "rotateX(7deg) rotateY(-7deg)";

            }
        );

    }


    /* =========================================================
       09. SMOOTH ANCHORS
    ========================================================= */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const id =
                        link.getAttribute("href");

                    if (
                        !id ||
                        id === "#"
                    ) return;


                    const target =
                        document.querySelector(id);

                    if (!target) return;


                    event.preventDefault();


                    target.scrollIntoView({
                        behavior:
                            reduceMotion
                                ? "auto"
                                : "smooth",
                        block: "start"
                    });

                }
            );

        });


    /* =========================================================
       10. MOBILE MENU
    ========================================================= */

    const menuToggle =
        document.querySelector(".menu-toggle");

    const nav =
        document.querySelector(".nav");


    if (menuToggle && nav) {

        menuToggle.addEventListener(
            "click",
            () => {

                const isOpen =
                    nav.classList.toggle("nav-open");

                menuToggle.classList.toggle(
                    "menu-open",
                    isOpen
                );

                document.body.classList.toggle(
                    "menu-is-open",
                    isOpen
                );

            }
        );


        nav.querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        nav.classList.remove(
                            "nav-open"
                        );

                        menuToggle.classList.remove(
                            "menu-open"
                        );

                        document.body.classList.remove(
                            "menu-is-open"
                        );

                    }
                );

            });

    }

});
/* =========================================================
   COPY EMAIL
========================================================= */

const copyEmailButton =
    document.querySelector("#copy-email-button");

const contactEmail =
    document.querySelector("#contact-email");


if (copyEmailButton && contactEmail) {

    copyEmailButton.addEventListener("click", async () => {

        const email =
            contactEmail.textContent.trim();

        try {

            await navigator.clipboard.writeText(email);

            copyEmailButton.classList.add("is-copied");

            copyEmailButton.innerHTML =
                `СКОПИРОВАНО <span>✓</span>`;

            setTimeout(() => {

                copyEmailButton.classList.remove("is-copied");

                copyEmailButton.innerHTML =
                    `КОПИРОВАТЬ <span>↗</span>`;

            }, 1600);

        } catch (error) {

            /*
             * fallback для локального файла,
             * где clipboard иногда блокируется
             */

            const textarea =
                document.createElement("textarea");

            textarea.value = email;

            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);

            textarea.select();

            document.execCommand("copy");

            textarea.remove();


            copyEmailButton.classList.add("is-copied");

            copyEmailButton.innerHTML =
                `СКОПИРОВАНО <span>✓</span>`;

            setTimeout(() => {

                copyEmailButton.classList.remove("is-copied");

                copyEmailButton.innerHTML =
                    `КОПИРОВАТЬ <span>↗</span>`;

            }, 1600);

        }

    });

}





