import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product.name, product.price, product.unit, qty);
    alert(product.name + " added to cart!");
  };

  return (
    <div className="col-12 col-sm-6 col-lg-4 mb-4">
      <div className="card h-100" style={{ backgroundColor: "blanchedalmond" }}>
        <img
          src={product.image}
          className="card-img-top product-card-img"
          alt={product.name}
        />
        <div className="card-body d-flex flex-column text-center">
          <h4 className="card-title">{product.name}</h4>
          <div className="mb-2 d-flex justify-content-center align-items-center gap-2 flex-wrap">
            <span>Price</span>
            <input
              type="text"
              readOnly
              value={`₹ ${product.price}`}
              className="price-input"
              aria-label={`${product.name} price`}
            />
            <span>/{product.unit}</span>
          </div>
          <div className="mb-3 d-flex justify-content-center align-items-center gap-2 flex-wrap">
            <input
              type="number"
              min="1"
              max="10"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="qty-input"
              aria-label={`${product.name} quantity`}
            />
            <span>{product.unit}</span>
          </div>
          <button
            type="button"
            className="btn w-100 mt-auto"
            style={{ backgroundColor: "green", color: "white" }}
            onClick={handleAdd}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}