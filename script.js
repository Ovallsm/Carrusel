carouselImg = document.getElementById("carousel-img");

TimeBettweenSlides = 7000;

img1 = "img/img1.png";
img2 = "img/img2.jpg";
img3 = "img/img3.jpg";

carouselImg.src = img1
setInterval(() => {
    changeIMG()
}, TimeBettweenSlides);

function changeIMG() {
    if (carouselImg.src.includes(img1)) {
        fadeAndChange(img2)
    } else if (carouselImg.src.includes(img2)) {
        fadeAndChange(img3)
    } else {
        fadeAndChange(img1)
    }
}
function changeIMGPrev() {
    if (carouselImg.src.includes(img1)) {
        fadeAndChange(img3)
    } else if (carouselImg.src.includes(img2)) {
        fadeAndChange(img1)
    } else {
        fadeAndChange(img2)
    }
}
function fadeAndChange(img) {
    carouselImg.style.opacity = 0;
    setTimeout(() => {
        carouselImg.src = img;
        carouselImg.style.opacity = 1;
    }, 500);
}

prevBtn = document.getElementById("prev-btn");
nextBtn = document.getElementById("next-btn");

prevBtn.addEventListener("click", () => {
    changeIMGPrev()
});
nextBtn.addEventListener("click", () => {
    changeIMG()
});
