import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {

  return (
    <div>

      {products.map((p) => (
        <ProductCard
          key={p.id}
          title={p.title}
          price={p.price}
          onAdd={() => addToCart(p)}
        />
      ))}

    </div>
  );
}

export default ProductList;