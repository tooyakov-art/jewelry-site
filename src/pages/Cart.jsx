import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cartIds = JSON.parse(localStorage.getItem('cart') || '[]');
    const items = cartIds.map(id => products.find(p => p.id === id)).filter(Boolean);
    setCartItems(items);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (id) => {
    const cartIds = JSON.parse(localStorage.getItem('cart') || '[]');
    const updated = cartIds.filter((itemId, index) => {
      if (itemId === id && cartIds.indexOf(id) === index) return false;
      return true;
    });
    localStorage.setItem('cart', JSON.stringify(updated));
    setCartItems(cartItems.filter((item, index) => cartItems.indexOf(item) !== index || item.id !== id));
  };

  return (
    <div className="cart">
      <h1>Корзина</h1>

      {cartItems.length === 0 ? (
        <div>
          <p>Корзина пуста</p>
          <Link to="/catalog">Перейти в каталог</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="cart-item">
                <div className="item-image">[Фото]</div>
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p>{item.carats} карат · {item.cut}</p>
                </div>
                <div className="item-price">{item.price.toLocaleString()} ₸</div>
                <button onClick={() => removeItem(item.id)}>Удалить</button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Итого: {total.toLocaleString()} ₸</h3>
            <button className="checkout-btn">Оформить заказ</button>
          </div>

          <form className="order-form">
            <h3>Оформление заказа</h3>
            <input type="text" placeholder="Имя" required />
            <input type="tel" placeholder="Телефон" required />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Комментарий к заказу"></textarea>
            <button type="submit">Отправить заявку</button>
          </form>
        </>
      )}
    </div>
  );
}
