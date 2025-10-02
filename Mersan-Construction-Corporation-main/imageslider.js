let images = ["building-9682225_1280.jpg", "buildings-205986_1280.jpg", "construction-site-3871804_1280.jpg"]; 
let index = 0;
let slider = document.getElementById("slider");

setInterval(() => {
  index = (index + 1) % images.length; 
  slider.src = images[index];
}, 2000); 
