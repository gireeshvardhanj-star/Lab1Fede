function ProductCard({ title, price, onAdd }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>Price: {price}</p>

      <button onClick={onAdd}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;