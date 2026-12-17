
import { fetchData } from "./fetch_api.js"

(() => {
    fetchData()
})()

let images = [

    "https://tse3.mm.bing.net/th/id/OIP.LMvG10Z6sePhRGXtu9GPwgHaDt?r=0&pid=Api&h=220&P=0 https://i.pinimg.com/originals/3f/89/20/3f8920fc56b8a8b3d630974b730234c5.png",

    "https://static.vecteezy.com/system/resources/thumbnails/004/299/835/small_2x/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg",


    "https://tse3.mm.bing.net/th/id/OIP._D49WSHJ1o0SeZ0szsS6BAHaEP?r=0&pid=Api&h=220&P=0"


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