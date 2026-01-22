// Hero Image Slider
var images = [
    "./images/header-main-image.png",
    "https://5.imimg.com/data5/TG/DN/MY-37294786/designer-artificial-jewellery.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjZM2Z672zkKrYIi_lHJibPOGshznz3Q8xqQ&s",
    "https://png.pngtree.com/thumb_back/fh260/background/20250224/pngtree-indian-jewellery-gold-image_16901904.jpg"
];
var index = 0;
function changeImage() {
    index++;
    if (index >= images.length) index = 0;
    document.getElementById("hero-img").src = images[index];
}

var cardImages = document.querySelectorAll(".card-img");
cardImages.forEach(img => {
    img.addEventListener("mouseover", () => img.src = img.dataset.hover);
    img.addEventListener("mouseleave", () => img.src = img.dataset.original);
});

function cardAlert(name) { alert("You clicked on " + name); }

function toggleMenu() { document.querySelector(".main-nav").classList.toggle("show"); }
