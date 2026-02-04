import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header>
      <div className="logo">
        <Link to="/">Ювелирный Дом</Link>
      </div>
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <Link to="/cart">Корзина</Link>
      </nav>
      <div className="contacts">
        <a href="tel:+77001234567">+7 700 123 45 67</a>
      </div>
    </header>
  );
}
