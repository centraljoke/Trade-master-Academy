document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ICONS
    ===================================================== */

    if (window.lucide) {
        lucide.createIcons();
    }


    /* =====================================================
       PRELOADER
    ===================================================== */

    const preloader =
        document.getElementById("preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            preloader.classList.add("hide");

        }, 700);

    });


    /* =====================================================
       YEAR
    ===================================================== */

    const year =
        document.getElementById("currentYear");

    if (year) {
        year.textContent =
            new Date().getFullYear();
    }


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const mobileButton =
        document.getElementById(
            "mobileMenuButton"
        );

    const mobileNav =
        document.getElementById(
            "mobileNav"
        );

    if (mobileButton && mobileNav) {

        mobileButton.addEventListener(
            "click",
            () => {

                mobileNav.classList.toggle(
                    "show"
                );

                mobileButton.innerHTML =
                    mobileNav.classList.contains("show")
                    ?
                    `<i data-lucide="x"></i>`
                    :
                    `<i data-lucide="menu"></i>`;

                lucide.createIcons();

            }
        );


        mobileNav
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        mobileNav.classList.remove(
                            "show"
                        );

                        mobileButton.innerHTML =
                            `<i data-lucide="menu"></i>`;

                        lucide.createIcons();

                    }
                );

            });

    }


    /* =====================================================
       AUTH MODAL
    ===================================================== */

    const authModal =
        document.getElementById(
            "authModal"
        );

    const openLogin =
        document.getElementById(
            "openLogin"
        );

    const heroRegister =
        document.getElementById(
            "heroRegister"
        );

    const ctaRegister =
        document.getElementById(
            "ctaRegister"
        );

    const mobileLogin =
        document.getElementById(
            "mobileLogin"
        );

    const closeAuth =
        document.getElementById(
            "closeAuth"
        );


    function openAuth() {

        authModal.classList.add("show");

        document.body.classList.add(
            "modal-open"
        );

    }


    function closeAuthModal() {

        authModal.classList.remove("show");

        document.body.classList.remove(
            "modal-open"
        );

    }


    [
        openLogin,
        heroRegister,
        ctaRegister,
        mobileLogin
    ].forEach(button => {

        if (button) {

            button.addEventListener(
                "click",
                openAuth
            );

        }

    });


    if (closeAuth) {

        closeAuth.addEventListener(
            "click",
            closeAuthModal
        );

    }


    const authBackground =
        authModal.querySelector(
            ".modal-background"
        );

    authBackground.addEventListener(
        "click",
        closeAuthModal
    );


    /* =====================================================
       AUTH TABS
    ===================================================== */

    const registerTab =
        document.getElementById(
            "registerTab"
        );

    const loginTab =
        document.getElementById(
            "loginTab"
        );

    const registerForm =
        document.getElementById(
            "registerForm"
        );

    const loginForm =
        document.getElementById(
            "loginForm"
        );

    const authTitle =
        document.getElementById(
            "authTitle"
        );

    const authDescription =
        document.getElementById(
            "authDescription"
        );


    registerTab.addEventListener(
        "click",
        () => {

            registerTab.classList.add(
                "active"
            );

            loginTab.classList.remove(
                "active"
            );

            registerForm.classList.remove(
                "hidden-form"
            );

            loginForm.classList.add(
                "hidden-form"
            );

            authTitle.textContent =
                "Create Account";

            authDescription.textContent =
                "Start your forex learning journey.";

        }
    );


    loginTab.addEventListener(
        "click",
        () => {

            loginTab.classList.add(
                "active"
            );

            registerTab.classList.remove(
                "active"
            );

            loginForm.classList.remove(
                "hidden-form"
            );

            registerForm.classList.add(
                "hidden-form"
            );

            authTitle.textContent =
                "Welcome Back";

            authDescription.textContent =
                "Login to continue your learning.";

        }
    );


    /* =====================================================
       DEMO REGISTER
    ===================================================== */

    registerForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const name =
                document.getElementById(
                    "registerName"
                ).value.trim();

            if (!name) return;

            alert(
                `Welcome ${name}! Your account interface is ready. We will connect the secure database in the next stage.`
            );

        }
    );


    /* =====================================================
       DEMO LOGIN
    ===================================================== */

    loginForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            alert(
                "The secure login system will be connected to the database in the backend stage."
            );

        }
    );


    /* =====================================================
       ESCAPE MODAL
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeAuthModal();

                closeCourseModal();

            }

        }
    );


    /* =====================================================
       COURSE MODALS
    ===================================================== */

    const courseModal =
        document.getElementById(
            "courseModal"
        );

    const closeCourse =
        document.getElementById(
            "closeCourse"
        );

    const courseTitle =
        document.getElementById(
            "courseTitle"
        );

    const courseDescription =
        document.getElementById(
            "courseDescription"
        );

    const courseButtons =
        document.querySelectorAll(
            ".course-button"
        );


    const descriptions = {

        "Forex Fundamentals":
            "Learn currency pairs, pips, lots, spreads, market sessions and the essential vocabulary used in forex trading.",

        "Technical Analysis":
            "Study charts, candlestick patterns, trends, support, resistance and technical analysis concepts.",

        "Fundamental Analysis":
            "Understand economic data, interest rates, inflation, central banks and other factors that can influence currencies.",

        "Risk Management":
            "Learn position sizing, risk percentage, stop loss, risk/reward and capital preservation concepts.",

        "Trading Psychology":
            "Explore discipline, patience, emotional control and the psychological challenges traders can face.",

        "Trading Strategies":
            "Study strategy concepts and learn how to test and evaluate ideas using historical or demo data."

    };


    function openCourse(course) {

        courseTitle.textContent =
            course;

        courseDescription.textContent =
            descriptions[course] ||
            "Course information will be available soon.";

        courseModal.classList.add(
            "show"
        );

        document.body.classList.add(
            "modal-open"
        );

    }


    function closeCourseModal() {

        courseModal.classList.remove(
            "show"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }


    courseButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                openCourse(
                    button.dataset.course
                );

            }
        );

    });


    closeCourse.addEventListener(
        "click",
        closeCourseModal
    );


    courseModal
        .querySelector(".modal-background")
        .addEventListener(
            "click",
            closeCourseModal
        );


    /* =====================================================
       RISK CALCULATOR
    ===================================================== */

    const balance =
        document.getElementById(
            "accountBalance"
        );

    const percentage =
        document.getElementById(
            "riskPercentage"
        );

    const stopLoss =
        document.getElementById(
            "stopLoss"
        );

    const result =
        document.getElementById(
            "riskResult"
        );

    const calculate =
        document.getElementById(
            "calculateRisk"
        );


    function calculateRisk() {

        const account =
            parseFloat(balance.value) || 0;

        const risk =
            parseFloat(percentage.value) || 0;

        const riskAmount =
            account * (
                risk / 100
            );


        result.textContent =
            "$" +
            riskAmount.toLocaleString(
                "en-US",
                {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }
            );

    }


    calculate.addEventListener(
        "click",
        calculateRisk
    );


    [
        balance,
        percentage,
        stopLoss
    ].forEach(input => {

        input.addEventListener(
            "input",
            calculateRisk
        );

    });


    /* =====================================================
       TIMEFRAME BUTTONS
    ===================================================== */

    const timeframeButtons =
        document.querySelectorAll(
            ".time-buttons button"
        );


    timeframeButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                timeframeButtons.forEach(
                    btn => {
                        btn.classList.remove(
                            "active"
                        );
                    }
                );

                button.classList.add(
                    "active"
                );

            }
        );

    });

});s