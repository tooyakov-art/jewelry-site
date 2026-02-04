import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div>Товар не найден</div>;

  return (
    <div className="product-page">
      <div className="gallery">
        {product.images.map((img, i) => (
          <div key={i} className="gallery-image">[Фото {i + 1}]</div>
        ))}
      </div>

      <div className="product-details">
        <h1>{product.name}</h1>
        <p className="price">{product.price.toLocaleString()} ₸</p>
        <p className={`stock ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
          {product.inStock ? 'В наличии' : 'Под заказ'}
        </p>

        <h3>Характеристики</h3>
        <table>
          <tbody>
            <tr><td>Артикул:</td><td>{product.article}</td></tr>
            <tr><td>Металл:</td><td>{product.metal}</td></tr>
            <tr><td>Вес:</td><td>{product.weight}</td></tr>
            <tr><td>Караты:</td><td>{product.carats}</td></tr>
            <tr><td>Огранка:</td><td>{product.cut}</td></tr>
          </tbody>
        </table>

        <p className="description">{product.description}</p>

        <button onClick={() => addToCart(product.id)}>Добавить в корзину</button>

        <section className="product-faq">
          <h3>Вопросы</h3>
          <details>
            <summary>Сертификат подлинности?</summary>
            <p>Да, прилагается геммологический сертификат.</p>
          </details>
        </section>

        <form className="contact-form">
          <h3>Есть вопросы?</h3>
          <input type="text" placeholder="Ваше имя" />
          <input type="tel" placeholder="Телефон" />
          <textarea placeholder="Вопрос"></textarea>
          <button type="submit">Отправить</button>
        </form>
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
