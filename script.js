const gallery = document.getElementById("gallery");
const images = gallery.getElementsByTagName("img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;

const imageArray = [];

for(let i = 0; i < images.length; i++){

    imageArray.push(images[i].src);

    images[i].addEventListener("click", function(){

        currentIndex = i;

        lightbox.style.display = "flex";

        lightboxImg.src = imageArray[currentIndex];

    });

}

nextBtn.addEventListener("click", function(){

    currentIndex++;

    if(currentIndex >= imageArray.length){
        currentIndex = 0;
    }

    lightboxImg.src = imageArray[currentIndex];

});

prevBtn.addEventListener("click", function(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = imageArray.length - 1;
    }

    lightboxImg.src = imageArray[currentIndex];

});

closeBtn.addEventListener("click", function(){

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", function(e){

    if(e.target === lightbox){
        lightbox.style.display = "none";
    }

});

function filterImages(type){

    const items =
    document.getElementsByClassName("gallery-item");

    for(let i = 0; i < items.length; i++){

        items[i].classList.remove("hide");

        if(type !== "all"){

            if(!items[i].classList.contains(type)){
                items[i].classList.add("hide");
            }

        }

    }

}