
import { fetchData } from "./fetch_api.js"

(() => {
    fetchData()
})()

let images = [

    "https://cdn.scenesku.com/resources/holiday_general_ecommerce_hero_banner_blue_gifts_and_accessories.webp?w=400&dpr=2&q=92&sharpen=1",

    "https://cdn.scenesku.com/resources/baby_kids_hero_banner_nursery_essentials.webp?w=2000",


    "https://cdn.scenesku.com/resources/sports_fitness_hero_banner_gym_essentials.webp?w=400&dpr=2&q=92&sharpen=1",


    "https://cdn.scenesku.com/resources/holiday_specials_hero_banner_warm_luxury_products.webp?w=400&dpr=2&q=92&sharpen=1",


    "https://cdn.scenesku.com/resources/beauty_skincare_hero_banner_floral_luxury.webp?w=400&dpr=2&q=92&sharpen=1",


    "https://cdn.scenesku.com/resources/electronics_gaming_hero_banner_neon_workspace.webp?w=400&dpr=2&q=92&sharpen=1"


]
let index = 0
function showimages() {
    document.getElementById("img").src = images[index]
}
showimages()

function prev() {
    index--
    if (index < 0) {
        index = images.length - 1
    }
    showimages()
}

document.getElementById("prev").addEventListener("click", prev)


function next() {
    index++
    if (index == images.length) {
        index = 0
    }
    showimages()

}
document.getElementById("next").addEventListener("click", next)


setInterval(() => next(), 2000);


(() => {
    let items = JSON.parse(localStorage.getItem("products"))
    items = items.slice(0, 6)

    document.getElementById("category_items").innerHTML = `
    ${items.map((item) => {
        return `
       <div class="category-card">
    <img src="${item.image}" alt="${item.category}">
    <p>${item.category}</p>
</div>
            `
    }).join("")
        }
    `

})();



(() => {

    let items = JSON.parse(localStorage.getItem("products"))
    items = items.slice(10, 14)

    document.getElementById("best_seller_items").innerHTML = `
       ${items.map((product) => {
        return `
      <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 class="product-title">
                    ${product.title}
                </h3>

               

                <div class="product-rating">
                    ⭐ ${product.rating.rate}
                    <span>(${product.rating.count} reviews)</span>
                </div>

                <h2 class="product-price">
                    $${product.price}
                </h2>

                <div class="product-buttons">
                    <button class="add-cart" onclick="addToCart()">
                        Add to Cart
                    </button>

                    <button class="buy-now">
                        Buy Now
                    </button>
                </div>

            </div>
        </div>
        `
    }).join("")

        }
       `
})();



window.addToCart = function () {
    alert("Gaurav");
};