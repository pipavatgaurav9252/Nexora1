function showProducts() {
    let products = JSON.parse(localStorage.getItem("products"))
    console.log(products)
    document.getElementById("container").innerHTML = `
    
    ${products.map((product) => {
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
                    <button class="add-cart">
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
}
showProducts()