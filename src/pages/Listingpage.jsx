import { useState, useEffect } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import "./Listingpage.css";

function Listingpage() {

    const [products, setProducts] = useState([]);

    useEffect(() => {

        async function fetchProducts() {

            const data = await getProducts();

            console.log(data);

            setProducts(data.products);
        }

        fetchProducts();

    }, []);

    return (
        <>
        <h1 className="heading">
            Shopping Store</h1>

        <div className="product-grid">
            {
                products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        />
                ))
            }
        </div>
        </>
    );
}

export default Listingpage;