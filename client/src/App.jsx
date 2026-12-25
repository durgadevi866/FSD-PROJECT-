import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [cakes, setCakes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [cakeMessage, setCakeMessage] = useState('');
  const [orderMessage, setOrderMessage] = useState('');

  useEffect(() => {
    fetch('https://crumb-and-co-api-n00z.onrender.com/api/cakes')
      .then((res) => res.json())
      .then((data) => setCakes(data))
      .catch((err) => console.error('Failed to fetch bakery items:', err));
  }, []);

  const categories = ['All', 'Cakes', 'Cupcakes', 'Pastries'];

  const filteredCakes =
    selectedCategory === 'All'
      ? cakes
      : cakes.filter((item) => item.category === selectedCategory);

  const addToCart = (item) => {
    setCart([...cart, item]);
    setOrderMessage('');
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      const response = await fetch('https://crumb-and-co-api-n00z.onrender.com/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, cakeMessage, total: totalPrice })
      });
      const data = await response.json();
      setOrderMessage(data.message);
      setCart([]);
      setCakeMessage('');
    } catch {
      setOrderMessage('Checkout failed. Check backend connection.');
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="navbar">
        <div className="brand">
          <span className="logo-icon">🎂</span>
          <h1>Crumb & Co.</h1>
        </div>
        <div className="cart-badge">
          🛍️ Order Box: <strong>{cart.length}</strong> items (₹{totalPrice})
        </div>
      </header>

      {/* Hero Banner */}
      <section className="hero">
        <h2>Freshly Baked Happiness, Delivered</h2>
        <p>Handcrafted celebration cakes, artisan pastries, and custom dessert boxes.</p>
      </section>

      {/* Category Filter Buttons */}
      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Content: Bakery Grid + Order Box */}
      <main className="main-layout">
        <div className="cake-grid">
          {filteredCakes.map((item) => (
            <div key={item.id} className="cake-card">
              <img src={item.image} alt={item.name} className="cake-img" />
              <div className="cake-info">
                <span className="category-tag">{item.category}</span>
                <h3>{item.name}</h3>
                <p className="detail-tag">✨ {item.tag}</p>
                <div className="card-footer">
                  <span className="price">₹{item.price}</span>
                  <button className="add-btn" onClick={() => addToCart(item)}>
                    + Add to Box
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary Box */}
        <aside className="cart-panel">
          <h3>Your Bakery Box</h3>
          {cart.length === 0 ? (
            <p className="empty-cart">Your box is empty. Pick something sweet!</p>
          ) : (
            <>
              <ul className="cart-list">
                {cart.map((item, index) => (
                  <li key={index} className="cart-item">
                    <span>{item.name}</span>
                    <div>
                      <span>₹{item.price}</span>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(index)}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <input
                type="text"
                className="message-input"
                placeholder="Custom cake message (optional)..."
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
              />

              <div className="cart-total">
                <strong>Total:</strong>
                <strong>₹{totalPrice}</strong>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Place Cake Order
              </button>
            </>
          )}
          {orderMessage && <p className="order-success">{orderMessage}</p>}
        </aside>
      </main>
    </div>
  );
}
