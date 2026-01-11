const images = [
  "assets/images/img1.png",
  "assets/images/img2.png",
  "assets/images/img3.png"
];

let index = 0;
const mainImage = document.getElementById("mainImage");

window.setImage = (i) => {
  index = i;
  mainImage.src = images[i];
};

window.nextImage = () => {
  index = (index + 1) % images.length;
  setImage(index);
};

window.prevImage = () => {
  index = (index - 1 + images.length) % images.length;
  setImage(index);
};
