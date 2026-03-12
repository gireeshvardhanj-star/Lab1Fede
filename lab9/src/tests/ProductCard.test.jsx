import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductCard from "../components/ProductCard";

test("renders product title and price", () => {

  render(
    <ProductCard
      title="Phone"
      price="500"
      onAdd={() => {}}
    />
  );

  expect(screen.getByText("Phone")).toBeInTheDocument();
  expect(screen.getByText("Price: 500")).toBeInTheDocument();

});