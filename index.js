
// 1. Mobile Menu
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// 2. Dark and Light Mode
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")) {
        themeBtn.innerHTML = "🌙";
    }
    else {
        themeBtn.innerHTML = "☀️";
    }

});


// 3. Typing Animation
let words = [
    "Web Developer",
    "B.Tech Student",
    "Programmer",
    "Cloud Enginner",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let typing = document.getElementById("typing");

function typeEffect() {

    if(charIndex < words[wordIndex].length) {

        typing.innerHTML += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else {

        setTimeout(eraseEffect, 1200);

    }

}

function eraseEffect() {

    if(charIndex > 0) {

        typing.innerHTML = words[wordIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }
    else {

        wordIndex++;

        if(wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(typeEffect, 300);

    }

}

typeEffect();


// 4. Contact Form Validation
let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    if(name === "" || email === "" || message === "") {

        formMessage.innerHTML = "Please fill all fields.";

    }

    else {

        formMessage.innerHTML =
            "Thank you " + name + "! Your message is ready.";

        contactForm.reset();

    }

});
