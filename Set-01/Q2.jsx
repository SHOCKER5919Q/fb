import React, { Component } from "react";

function Navbar() {
  return <h2>My E-Commerce Store</h2>;
}

// Stateless component
function ProductItem({ name, price, discount, image }) {
  return (
    <div>
      <img src={image} width="100" alt={name} />
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
      <p>Discount Price: ₹{price - price * discount / 100}</p>
    </div>
  );
}

// Class component
class ProductList extends Component {
  render() {
    return (
      <div>
        <ProductItem name="Phone" price={20000} discount={10}
          image="https://placehold.co/100" />
        <ProductItem name="Laptop" price={50000} discount={20}
          image="https://placehold.co/100" />
      </div>
    );
  }
}

export default function App() {
  const username = "Saket";

  return (
    <div>
      <Navbar />
      <h3>{`Hello, ${username}!`}</h3>
      <ProductList />
    </div>
  );
}
