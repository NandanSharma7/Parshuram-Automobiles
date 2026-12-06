// 1. Mobile menu: show or hide the links when Menu is clicked
let menubutton = document.getElementById("menubutton");
let navlinks = document.getElementById("navlinks");

menubutton.addEventListener("click", function () {
    navlinks.classList.toggle("open");
    if (navlinks.classList.contains("open")) {
        menubutton.setAttribute("aria-expanded", "true");
    } else {
        menubutton.setAttribute("aria-expanded", "false");
    }
});

// 2. Home page hero slider: change the picture every 4 seconds
let heroimage = document.getElementById("heroimage");
let slidefiles = ["shopfront.webp", "parts-wall.webp", "garage-work.webp"];
let slidetext = [
    "Parshuram Automobiles shop front, Washim",
    "Wall of genuine spare parts at Parshuram Automobiles",
    "Mechanic at work at Gajanan Auto Care"
];
let index = 0;

if (heroimage !== null) {
    setInterval(function () {
        index = (index + 1) % slidefiles.length; // goes back to 0 after the last picture
        heroimage.setAttribute("src", slidefiles[index]);
        heroimage.setAttribute("alt", slidetext[index]);
    }, 4000);
}

// 3. Gallery: click a small photo to show it in the big box
let gallery = document.getElementById("gallery");
let bigimage = document.getElementById("bigimage");

if (gallery !== null) {
    gallery.addEventListener("click", function (e) {
        if (e.target.classList.contains("thumb")) {
            let thumbs = document.querySelectorAll(".thumb");
            for (let thumb of thumbs) {
                thumb.classList.remove("selected");
            }
            e.target.classList.add("selected");
            bigimage.setAttribute("src", e.target.getAttribute("src"));
            bigimage.setAttribute("alt", e.target.getAttribute("alt"));
        }
    });
}

// 4. Parts page: show only the parts of the chosen category
let filterbuttons = document.querySelectorAll(".filter");
let partcards = document.querySelectorAll(".partcard");
let partcount = document.getElementById("partcount");

for (let button of filterbuttons) {
    button.addEventListener("click", function (e) {
        let chosen = e.currentTarget.id; // the button id matches a class on the cards
        let count = 0;

        for (let other of filterbuttons) {
            other.classList.remove("active");
        }
        e.currentTarget.classList.add("active");

        for (let card of partcards) {
            if (chosen === "all" || card.classList.contains(chosen)) {
                card.classList.remove("hidden");
                count++;
            } else {
                card.classList.add("hidden");
            }
        }

        partcount.textContent = `Showing ${count} parts`;
    });
}
