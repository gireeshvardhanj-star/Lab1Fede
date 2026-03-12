import { useParams, Link, Outlet } from "react-router-dom";

function ProductDetails() {

  const { id } = useParams();

  return (
    <div>

      <h2>Product ID: {id}</h2>

      <Link to="reviews">See Reviews</Link>

      <Outlet />

    </div>
  );
}

export default ProductDetails;