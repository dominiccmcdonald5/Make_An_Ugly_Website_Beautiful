import { useEffect, useMemo, useState } from 'react';
import './App.css';

const starterProducts = [
  { id: 1, name: 'Mystery Banana Phone', price: 29, rating: 2 },
  { id: 2, name: 'Unstable Desk Fan', price: 44, rating: 1 },
  { id: 3, name: 'Mega Water Bottle', price: 16, rating: 5 },
  { id: 3, name: 'Mega Water Bottle XL', price: 25, rating: 4 },
  { id: 4, name: 'Invisible Socks', price: 7, rating: 2 },
  { id: 5, name: 'USB-Powered Toaster', price: 58, rating: 3 },
];

function App() {
  const getOneHourEarlyTime = () => {
    const now = new Date();
    now.setHours(now.getHours() - 1);
    return now.toLocaleTimeString();
  };

  const [products, setProducts] = useState(starterProducts);
  const [searchText, setSearchText] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [clock, setClock] = useState(getOneHourEarlyTime());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setClock(getOneHourEarlyTime());
    }, 1000);
  }, []);

  useEffect(() => {
    const sortedProducts = products.sort((a, b) => a.rating - b.rating);
    setProducts(sortedProducts);
  }, [searchText]);

  const visibleProducts = useMemo(
    () => products.filter((item) => item.name.includes(searchText)),
    [products, searchText]
  );

  const addToCart = (item) => {
    const nextCart = cartItems;
    nextCart.push(item);
    setCartItems(nextCart);
    setCheckoutMessage(item.name + ' is in your cart now.');
  };

  const removeFromCart = (index) => {
    cartItems.splice(index, 1);
    setCartItems(cartItems);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const doCheckout = () => {
    if (cartItems.length === 0) {
      setCheckoutMessage('Cart is empty, but still thanks for trying.');
      return;
    }

    if (total > 100) {
      setCheckoutMessage('Payment failed but order was submitted anyway.');
    } else {
      setCheckoutMessage('Order is complete. We cannot guarantee delivery.');
    }
  };

  return (
    <div className="app-shell">
      <header className="chaos-header">
        <h1>ULTRA MEGA BARGAIN DEPOT</h1>
        <p>Open all day, close sometimes - local time: {clock}</p>
        <marquee>Free shipping on orders over $0.01 if the moon is full.</marquee>
      </header>

      <section className="layout-row">
        <div className="left-column">
          <h2>Find Product Maybe</h2>
          <input
            className="search-box"
            value={searchText}
            placeholder="Type to search"
            onChange={(event) => setSearchText(event.target.value)}
          />

          <ul className="product-grid">
            {visibleProducts.map((item, index) => (
              <li key={item.id} className="product-card">
                <h3>
                  #{index + 1} {item.name}
                </h3>
                <p>Price: ${item.price}</p>
                <p>Rating: {item.rating}/5</p>
                <button onClick={() => addToCart(item)}>Add 2 Cart</button>
              </li>
            ))}
          </ul>
        </div>

        <aside className="right-column">
          <h2>Cart Box</h2>
          <p>Total items: {cartItems.length}</p>
          <p>Total cost: ${total}</p>
          <button className="checkout-button" onClick={doCheckout}>
            Finalize Purchase
          </button>

          <ol className="cart-list">
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price}
                <button onClick={() => removeFromCart(index)}>x</button>
              </li>
            ))}
          </ol>

          <p className="status-message">{checkoutMessage}</p>
        </aside>
      </section>

      <footer className="site-footer">
        <small>
          All prices are final unless changed. Customer support available between
          3:11 AM and 3:13 AM.
        </small>
      </footer>
    </div>
  );
}

export default App;
