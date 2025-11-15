let nextButton = document.querySelector(".next");
let prevButton = document.querySelector(".prev");

let images = document.querySelectorAll("img");
let imageContainer = document.querySelector(".container");

let currentImage = 1;
let timeout;

nextButton.addEventListener('click', () => {
    currentImage++;
    clearTimeout(timeout);
    slideImage();
})

prevButton.addEventListener('click', () => {
    currentImage--;
    clearTimeout(timeout);
    slideImage();
})


function slideImage() {
    if(currentImage > images.length) {
        currentImage = 1;
    } else if(currentImage < 1) {
        currentImage = images.length;
    }

    imageContainer.style.transform = `translate(-${(currentImage-1)*100}%)`;
    timeout = setTimeout(() => {
        currentImage++;
        slideImage();
    }, 3000)
}

slideImage();