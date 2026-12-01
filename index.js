function btn() {
    document.getElementById("nav-links").classList.toggle("show");
}

async function showProducts() {
  const res = await fetch("https://dummyjson.com/products/category/mens-shoes");
  const data = await res.json();

  document.getElementById("products").innerHTML = data.products.map(p => `
    <div class="card">
      <img src="${p.thumbnail}" width="150">
      <h3>${p.title}</h3>
      <p>₹${p.price}</p>
    </div>
  `).join("");
}
showProducts();





function btn() {
    document.getElementById("nav-links").classList.toggle("show");
}


let images = [
    "./images/head.png",
    "./images/per.png",
    "./images/shoes.png",
    "./images/orange.png",

]

let index = 0;

function showImage() {
    document.getElementById("image").src = images[index];
}
function nextImage() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    showImage();
}

function prevImage() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    showImage();
}
showImage();
intervalId = setInterval(nextImage, 3000);