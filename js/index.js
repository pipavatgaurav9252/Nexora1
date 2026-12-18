
import { fetchData } from "./fetch_api.js"

(() => {
    fetchData()
})()

let images = [

    "https://images.openai.com/static-rsc-4/4vjmyqV3jyApKrqkdkHLLFzl4jw0_o6JAtwSXJqd1aWtK28IilGpWHqKoaq7J7hPIYaymzFm3RnE6ugbfrUvKdFbBIV3bP_Lg5gV6KVnZHe0cTIrzemfx-EgB2IOsuBmHSBiYCDUUKEsb67D5FUFaOsvNmcDwIB853UjSCoSU40?purpose=inline",

    "https://images.openai.com/static-rsc-4/YVNYaVUPCU5So2aZ2I-gN1tc0ZyNh5Bkma1Vj8lQt4A4b1OGNIhg6Or6U_49vw7daMTaUWxM93mrkzCO_2p5BWnJX-g_hx73eRovYt_cRQqea8CDKRsYXCbgiPDAW15orq_bwNGqOl0nns2eJOxwA3tOaoI_KZJXDJn9IEOHyhyrVmBt9lDT7c2Na_K8IhbF?purpose=fullsize",

    "https://images.openai.com/static-rsc-4/jvhpK4drBQDN7E9zSR8EfssJr7D3xlwsjbI19w5G2b14BBd9LeFQq3t2OYzY-VVRATbxR4BCbBNXI863CxMSYObKFDElNwLYt5dEFXXQ2ORUCC_bekHuZmx-RLuF4IGEkUS9TcaFR5APtu3prlWfTjYNRpowVnuAykQaYGej4DEF9UiWW_-Ndxxypd6WMlxQ?purpose=fullsize",


    "https://images.openai.com/static-rsc-4/grUzEUrDiMrGh_gi8BIKupuvGkeuhEpqDunjGtBzrv-CJgeVfMcOofDmWyPNehWfXzBPluqsMA6_-ceZvHxkkywLOaJcUcpa8CIbwZLSNAxtfVM-9T2RxGEQ5ePMV5b3VW3Eqp7JDqxmktIB1Aitc_lh7mWaQ_Il6YVqO6oRMM80-708ZFF8NzJ4rANIS-q-?purpose=fullsize",


    "https://images.openai.com/static-rsc-4/0X7wTdru-5AzvOAsPzs7xieI9-Tc_bvYj-Q2MvHSub2Eg4UI2qQipVipkOp9LzXZ8-4nwaB1D8JtmXBHB09QIKFogZFyqRzOG026Eqr160fsTGFNj1GKXxgH7hI9YGT7DRtfmWuOvL0zFABh7J0tF5U4imshWLXualXNqbhatx-x5seTICBVU-5xyKclVW_K?purpose=fullsize",


    "https://images.openai.com/static-rsc-4/C38ohQFoTi708P1yE9m9Y9b-5uy_0ph6EFNdto8sn2lI_J1-E99BAibZPYgh88Hc1pjfVwECtxrjFMdLors-QktniBKr4OtlhHsgNbvpK_fggM2XEp3fcc4NMIX_7rYkqkSMhiHItcfFGRtjLmBpVuTZ24HRGFhL2t5pB5VGnE7VDFSjxOAikFloJLtOz1Y5?purpose=fullsize"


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
})()