
/* =========================================
   PERSONAL PORTFOLIO - JAVASCRIPT
   Muneef Ullah
========================================= */


/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const currentYear = document.getElementById("current-year");

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

const sections = document.querySelectorAll(
    "main section[id]"
);


/* Check whether the visitor prefers reduced motion */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

// Open or close the mobile navigation menu.

function toggleMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change the hamburger icon.
    menuToggle.textContent = isOpen ? "×" : "☰";

}


// Close the mobile navigation menu.

function closeMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    // Restore the hamburger icon.
    menuToggle.textContent = "☰";

}


// Listen for hamburger button clicks.

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", toggleMenu);

}


// Close the menu when a navigation link is clicked.

navigationLinks.forEach((link) => {

    link.addEventListener("click", closeMenu);

});


// Close the menu when clicking outside the navigation.

document.addEventListener("click", (event) => {

    if (!menuToggle || !navLinks) {
        return;
    }

    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (
        navLinks.classList.contains("active") &&
        !clickedInsideMenu &&
        !clickedToggle
    ) {
        closeMenu();
    }

});


// Close the menu when the Escape key is pressed.

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// Close the mobile menu when returning to desktop width.

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {
        closeMenu();
    }

});


/* =========================================
   3. SMOOTH SCROLLING
========================================= */

// Find all links that point to sections on this page.

const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
);

internalLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        // Ignore empty links.
        if (!targetId || targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        // Do not interfere with links whose target does not exist.
        if (!targetSection) {
            return;
        }

        event.preventDefault();

        // Scroll smoothly to the selected section.
        targetSection.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

        // Update the URL hash without reloading the page.
        if (window.location.hash !== targetId) {

            history.pushState(null, "", targetId);

        }

    });

});


/* =========================================
   4. DYNAMIC FOOTER YEAR
========================================= */

// Automatically display the current year.

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
========================================= */

// Add animation styles through JavaScript.
// This avoids changing the existing CSS file.

function addRevealStyles() {

    const style = document.createElement("style");

    style.textContent = `
        .js-reveal {
            opacity: 0;
            transform: translateY(25px);
            transition:
                opacity 0.7s ease,
                transform 0.7s ease;
        }

        .js-reveal.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
            .js-reveal {
                opacity: 1;
                transform: none;
                transition: none;
            }
        }
    `;

    document.head.appendChild(style);

}


// Select the elements that should animate into view.

const revealElements = document.querySelectorAll(
    [
        ".section-heading",
        ".about-text",
        ".detail-card",
        ".skill-card",
        ".project-card",
        ".education-card",
        ".contact-box"
    ].join(",")
);


// Reveal elements when they enter the viewport.

function initializeRevealAnimations() {

    if (!revealElements.length) {
        return;
    }

    // If the visitor prefers reduced motion,
    // show everything without animation.

    if (prefersReducedMotion) {
        return;
    }

    // Add animation styles.
    addRevealStyles();

    // Add the animation class to each element.

    revealElements.forEach((element, index) => {

        element.classList.add("js-reveal");

        // Slightly stagger nearby cards.
        const delay = Math.min(index % 4, 3) * 80;

        element.style.transitionDelay = `${delay}ms`;

    });


    // Check whether Intersection Observer is supported.

    if (!("IntersectionObserver" in window)) {

        revealElements.forEach((element) => {

            element.classList.add("is-visible");

        });

        return;

    }


    // Create an observer to detect visible elements.

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    // Stop observing after the animation runs once.
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    // Start observing all selected elements.

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}


/* =========================================
   6. ACTIVE NAVIGATION
========================================= */

// Highlight the navigation link for the section
// currently visible on the screen.

function updateActiveNavigation(sectionId) {

    navigationLinks.forEach((link) => {

        const targetId = link.getAttribute("href");

        if (targetId === `#${sectionId}`) {

            link.setAttribute("aria-current", "location");

            // Use existing theme colours.
            link.style.color = "var(--primary-dark)";

        } else {

            link.removeAttribute("aria-current");

            // Restore the normal navigation colour.
            link.style.removeProperty("color");

        }

    });

}


// Observe sections as the visitor scrolls.

function initializeActiveNavigation() {

    if (!sections.length || !navigationLinks.length) {
        return;
    }

    // Set the initial active section.

    if (window.scrollY < 150) {

        updateActiveNavigation("home");

    }


    if (!("IntersectionObserver" in window)) {
        return;
    }


    const sectionObserver = new IntersectionObserver(
        (entries) => {

            // Find the visible section with the largest
            // intersection area.

            const visibleEntries = entries.filter(
                (entry) => entry.isIntersecting
            );

            if (!visibleEntries.length) {
                return;
            }

            const mostVisibleSection = visibleEntries.reduce(
                (previous, current) => {

                    return current.intersectionRatio >
                        previous.intersectionRatio
                        ? current
                        : previous;

                }
            );

            updateActiveNavigation(
                mostVisibleSection.target.id
            );

        },
        {
            threshold: [0.1, 0.25, 0.5, 0.75],
            rootMargin: "-15% 0px -60% 0px"
        }
    );


    sections.forEach((section) => {

        sectionObserver.observe(section);

    });

}


/* =========================================
   7. INITIALIZE WEBSITE FEATURES
========================================= */

// Run the features after the HTML document is ready.

function initializePortfolio() {

    initializeRevealAnimations();

    initializeActiveNavigation();

}


// Start the website functionality.

initializePortfolio();
