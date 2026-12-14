
const artworks = [
    {
        title: "Semi Abstract Panel",
        image: "images/artwork1.jpg",
        color: "#B9473E",
        textColor: "#ffffff",
        description: "An illustration depicting a semi abstract panel. I was required to select your favorite color combinations from the color wheel and use them to create a semi abstract panel. This panel was meant to feature an intricate, nature-inspired drawing that skillfully engages both positive and negative space."
    },
    {
        title: "Complementary/Split Complementary/Double Complementary",
        image: "images/artwork2.jpg",
        color: "#D97836",
        textColor: "#ffffff",
        description: "One part of a collection of three abstract panels. It uses split complementary contrast."
    },
    {
        title: "Light, Color, Time and Space",
        image: "images/artwork3.jpg",
        color: "#E5C44F",
        textColor: "#000000",
        description: "One part of a collection of illustrations meant to portray different times of day. This one portrays a pool table in the evening based off my grandpa's house all the way in Virginia."
    },
    {
        title: "The Color and Sound Project.",
        image: "images/artwork4.jpg",
        color: "#f4b6a6",
        textColor: "#000000",
        description: "One part of a collection of four panels that was meant to uses a different technique. This one is digital media."
    },
    {
        title: "Light, Color, Time and Space",
        image: "images/artwork5.jpg",
        color: "#527FA8",
        textColor: "#FFFFFF",
        description: "One part of a collection of illustrations meant to portray different times of day. This one portrays the outside of a house at night. My dad had a set of plants outside our house that i used to base this piece off of."
    },
    {
        title: "Light, Color, Time and Space",
        image: "images/artwork6.jpg",
        color: "#8870A5",
        textColor: "#FFFFFF",
        description: "One part of a collection of illustrations meant to portray different times of day using only three colors. This one portrays my bedroom in the daytime using the color purple."
    },
];

function showArtwork(index) {
    const artwork = artworks[index];

    document.getElementById("detail-title").textContent = artwork.title;
    document.getElementById("detail-category").textContent = artwork.category;
    document.getElementById("detail-description").textContent = artwork.description;

    const image = document.getElementById("large-image");
    image.src = artwork.image;
    image.alt = artwork.title;

    const gallery = document.getElementById("gallery");
    const detail = document.getElementById("artwork-view");

    // Apply this artwork's background and text colors.
    document.body.style.backgroundColor = artwork.color;
    document.body.style.color = artwork.textColor;
    document.body.classList.add("artwork-page");

    gallery.classList.add("fade-out");

    setTimeout(() => {
        gallery.style.display = "none";
        detail.style.display = "grid";

        requestAnimationFrame(() => {
            detail.classList.add("active");
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 300);
}

function showGallery() {
    const gallery = document.getElementById("gallery");
    const detail = document.getElementById("artwork-view");

    detail.classList.remove("active");

    setTimeout(() => {
        detail.style.display = "none";
        gallery.style.display = "block";
        gallery.classList.remove("fade-out");

        // Restore the ivory homepage.
        document.body.style.backgroundColor = "#F5F0E6";
        document.body.style.color = "#29251C";
        document.body.classList.remove("artwork-page");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 300);
}
