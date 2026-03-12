import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductList from "../components/ProductList";

test("renders multiple products", () => {

  const products = [
    { id: 1, title: "Phone", price: 500 },
    { id: 2, title: "Laptop", price: 1000 }
  ];

  render(
    <ProductList
      products={products}
      addToCart={() => {}}
    />
  );

  expect(screen.getByText("Phone")).toBeInTheDocument();
  expect(screen.getByText("Laptop")).toBeInTheDocument();

});