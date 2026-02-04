import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products, cuts } from '../data/products';

export default function Catalog() {
  const [selectedCut, setSelectedCut] = useState('');

  const filteredProducts = selectedCut
    ? products.filter(p => p.cut === selectedCut)
    : products;

  return (
    <div className="catalog">
      <h1>Каталог</h1>

      <aside className="filters">
        <h3>Огранка</h3>
        <label>
          <input
            type="radio"
            name="cut"
            checked={selectedCut === ''}
            onChange={() => setSelectedCut('')}
          />
          Все
        </label>
        {cuts.map(cut => (
          <label key={cut}>
            <input
              type="radio"
              name="cut"
              checked={selectedCut === cut}
              onChange={() => setSelectedCut(cut)}
            />
            {cut}
          </label>
        ))}
      </aside>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">[Фото]</div>
            <h3>{product.name}</h3>
            <p className="price">{product.price.toLocaleString()} ₸</p>
            <p className="carats">{product.carats} карат · {product.cut}</p>
            <Link to={`/product/${product.id}`}>Подробнее</Link>
            <button onClick={() => addToCart(product.id)}>В корзину</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function addToCart(productId) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Добавлено в корзину');
}
