function openLetter(letterId) {

    const letter = document.getElementById(letterId);

    letter.classList.add("show");

    document.body.style.overflow = "hidden";
}


function closeLetter(letterId) {

    const letter = document.getElementById(letterId);

    letter.classList.remove("show");

    document.body.style.overflow = "auto";
}


/* Close when clicking outside the letter */

document.querySelectorAll(".popup").forEach(function(popup) {

    popup.addEventListener("click", function(event) {

        if (event.target === popup) {

            popup.classList.remove("show");

            document.body.style.overflow = "auto";
        }

    });

});


/* Close with Escape */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        document.querySelectorAll(".popup").forEach(function(popup) {

            popup.classList.remove("show");

        });

        document.body.style.overflow = "auto";
    }

});
