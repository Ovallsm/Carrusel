carouselImg = document.getElementById("carousel-img");

TimeBettweenSlides = 7000;

img1 = "img/img1.png";
img2 = "img/img2.jpg";
img3 = "img/img3.jpg";

carouselImg.src = img1
setInterval(() => {
    if (carouselImg.src.includes(img1)) {
        fadeAndChange(img2)
    } else if (carouselImg.src.includes(img2)) {
       fadeAndChange(img3)
    } else {
        fadeAndChange(img1)
    }   
}, TimeBettweenSlides);

function fadeAndChange(img) {
carouselImg.style.opacity = 0;
setTimeout(() => {
    carouselImg.src = img;
    carouselImg.style.opacity = 1;
}, 500);
}