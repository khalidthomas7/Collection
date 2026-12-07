
const artworks = [
    {
        title: "Artwork One",
        category: "Digital Illustration",
        image: "images/artwork1.jpg",
        color: "#B9473E",
        textColor: "#FFFFFF",
        description: "This artwork explores different visual ideas through the use of color, shape, and composition. It represents an experiment with digital illustration."
    },
    {
        title: "Artwork Two",
        category: "Graphic Design",
        image: "images/artwork2.jpg",
        color: "#D97836",
        textColor: "#FFFFFF",
        description: "This project focuses on graphic design and the relationship between different visual elements. It uses composition and contrast to communicate an idea."
    },
    {
        title: "Artwork Three",
        category: "Experimental Design",
        image: "images/artwork3.jpg",
        color: "#E5C44F",
        textColor: "#29251C",
        description: "An experimental project exploring different approaches to visual communication and creative expression."
    },
    {
        title: "Artwork Four",
        category: "Traditional Media",
        image: "images/artwork4.jpg",
        color: "#858585",
        textColor: "#FFFFFF",
        description: "This piece explores traditional artistic techniques and the use of different materials to create an interesting composition."
    },
    {
        title: "Artwork Five",
        category: "Typography",
        image: "images/artwork5.jpg",
        color: "#527FA8",
        textColor: "#FFFFFF",
        description: "A project exploring typography, lettering, and the visual qualities of text."
    },
    {
        title: "Artwork Six",
        category: "Mixed Media",
        image: "images/artwork6.jpg",
        color: "#8870A5",
        textColor: "#FFFFFF",
        description: "This artwork combines different visual elements and techniques to create a mixed-media composition."
    },
    {
        title: "Artwork Seven",
        category: "Creative Exploration",
        image: "images/artwork7.jpg",
        color: "#C47D91",
        textColor: "#FFFFFF",
        description: "This project explores another creative direction through visual experimentation, composition, and personal expression."
    }
];

const paperBackground = "url('images/paper.gif')";

function showArtwork(index) {
    const artwork = artworks[index];

    const gallery = document.getElementById("gallery");
    const detail = document.getElementById("artwork-view");

    document.getElementById("detail-title").textContent = artwork.title;
    document.getElementById("detail-category").textContent = artwork.category;
    document.getElementById("detail-description").textContent = artwork.description;

    const image = document.getElementById("large-image");
    image.src = artwork.image;
    image.alt = artwork.title;

    // Switch from the animated paper background to the artwork color.
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = artwork.color;
    document.body.style.color = artwork.textColor;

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

        // Restore the animated paper GIF background.
        document.body.style.backgroundColor = "#F5F0E6";
        document.body.style.backgroundImage = paperBackground;
        document.body.style.color = "#29251C";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 300);
}
