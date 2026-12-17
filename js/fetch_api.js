
export async function fetchData() {
    try {
        let response = await fetch("https://fakestoreapi.com/products");
        let result = await response.json();
        let products = JSON.stringify(result)
        localStorage.setItem("products", products)


    } catch (error) {
        console.error("Error fetching data:", error);
    }
}


