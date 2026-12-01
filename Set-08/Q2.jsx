import React from "react";

function Product(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Price: ₹{props.price}</p>
      <p>Category: {props.category}</p>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <h1>Product Details</h1>
      <Product name="Laptop" price={50000}
        category="Electronics" />
    </div>
  );
}
