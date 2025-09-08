// App.tsx
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";

type Product = {
  id: string;
  name: string;
  price: number;
};

type CartItem = Product & { quantity: number };

export default function App() {
  const [products, setProducts] = useState<any>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("/api/products")
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => {
        setErrorMsg("Fetch failed");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [filter]);

  const filtered = products.filter((p: any) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  function addToCart(id: string) {
    const prod = products.find((p: any) => p.id === id);
    if (!prod) {
      alert("Product not found!");
      return;
    }
    const exist = cart.find((item) => item.id === id);
    if (exist) {
      exist.quantity += 1;
      setCart([...cart]);
    } else {
      setCart([...cart, { ...prod, quantity: 1 }]);
    }
  }

  function clearCart() {
    if (!window.confirm("Clear cart?")) return;
    setCart([]);
  }

  return (
    <div>
      <h1>Shop</h1>
      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Search..."
      />
      {loading && <span>Loading...</span>}
      <ul>
        {filtered.map((p: any) => (
          <li key={p.id}>
            {p.name} - ${p.price}
            <button onClick={() => addToCart(p.id)}>Add</button>
          </li>
        ))}
      </ul>
      <h2>Your Cart</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} x {item.quantity} = ${item.price * item.quantity}
          </li>
        ))}
      </ul>
      <p>Total: ${total}</p>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
