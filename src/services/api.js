const BASE_URL = "https://dummyjson.com/products";

export async function getProducts() {
    const response = await fetch(`${BASE_URL}?limit=194`);

    const data = await response.json();

    return data;
}