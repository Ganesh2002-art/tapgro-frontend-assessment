import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.title} className="image" />
      </div>

      <div className="card-content">
        <h3 className="name">{product.title}</h3>
        <p className="category">{product.category}</p>
        <p className="price">₹ {product.price}</p>
      </div>
    </div>
  );
}

export default ProductCard;
