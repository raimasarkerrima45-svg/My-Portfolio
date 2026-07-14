// ===============================
// Live Date & Time
// ===============================

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        const now = new Date();

        clock.innerHTML = now.toLocaleString();
    }
}

setInterval(updateClock, 1000);
updateClock();


// ===============================
// Back To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// ===============================
// Contact Form Popup
// ===============================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Message Sent Successfully!");

        form.reset();

    });

}


// ===============================
// Active Navbar
// ===============================

const links = document.querySelectorAll(".nav-link");

links.forEach(link => {

    if (link.href === window.location.href) {

        link.classList.add("active");

    }

});