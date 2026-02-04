import { Link } from 'react-router-dom';
import { products } from '../data/products';

export default function Home() {
  const newProducts = products.slice(0, 2);

  return (
    <div className="home">
      <section className="hero">
        <h1>Эксклюзивные ювелирные изделия</h1>
        <p>Высокое качество · Сертифицированные камни · Изготовление на заказ</p>
      </section>

      <section className="new-arrivals">
        <h2>Новинки</h2>
        <div className="products-grid">
          {newProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">[Фото]</div>
              <h3>{product.name}</h3>
              <p className="price">{product.price.toLocaleString()} ₸</p>
              <p className="carats">{product.carats} карат</p>
              <Link to={`/product/${product.id}`}>Подробнее</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="custom-order">
        <h2>Изготовление на заказ</h2>
        <p>Создадим уникальное украшение по вашему эскизу</p>
        <button>Оставить заявку</button>
      </section>

      <section className="reviews">
        <h2>Отзывы клиентов</h2>
        <div className="review">
          <p>"Потрясающее качество! Кольцо превзошло все ожидания."</p>
          <span>— Айгуль К.</span>
        </div>
      </section>

      <section className="certification">
        <h2>Сертификация</h2>
        <p>Все камни имеют сертификаты подлинности</p>
      </section>

      <section className="faq">
        <h2>Частые вопросы</h2>
        <details>
          <summary>Как проверить подлинность камня?</summary>
          <p>Каждое изделие поставляется с сертификатом геммологической экспертизы.</p>
        </details>
        <details>
          <summary>Возможна ли доставка в регионы?</summary>
          <p>Да, доставляем по всему Казахстану курьерской службой.</p>
        </details>
      </section>
    </div>
  );
}
