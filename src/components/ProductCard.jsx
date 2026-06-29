import "./ProductCard.css";

function ProductCard({product}) {

    console.log(product);

    return (

        <div className="card">
            <img 
            className="card-img"
            src={product.thumbnail}
            alt={product.title}
            />

            <h2
                className="card-title">
                {product.title}
                </h2>

            <p>
                className="card-price"
                ₹{product.price}
                </p>

            <p>
                className="rating"
                ⭐{product.rating}
                </p>

            <p>
                className="card-category"
                {product.category}
                </p>

                <div className="buttons">

                  <button>View Details</button>
                  <button>Add To Cart</button>
                 </div>

        </div>

    );

}

export default ProductCard;