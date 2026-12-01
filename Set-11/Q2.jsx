import React, { Component } from "react";

function Navbar() {
  return <h2>My Shopping Store</h2>;
}

// Stateless component
function ProductItem({ name, price, image }) {
  return (
    <div>
      <img src={image} width="100" alt={name} />
      <h3>{name}</h3>
      <p>Original Price: ₹{price}</p>
      <p>Discount Price: ₹{price - price * 0.10}</p>
    </div>
  );
}

// Class component
class ProductList extends Component {
  render() {
    return (
      <div>
        <ProductItem name="Phone" price={20000}
          image="https://placehold.co/100" />
        <ProductItem name="Laptop" price={50000}
          image="https://placehold.co/100" />
      </div>
    );
  }
}

export default function App() {
  const username = "Student";
  return (
    <div>
      <Navbar />
      <h3>{`Hello, ${username}!`}</h3>
      <ProductList />
    </div>
  );
}
