import CartWidget from '../CartWidget/CartWidget'
import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <nav>
      <h2>HYROX Store</h2>

      <CartWidget />

      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/category/strength">
            Fuerza
          </Link>
        </li>

        <li>
          <Link to="/category/accessories">
            Accesorios
          </Link>
        </li>

        <li>
          <Link to="/cart">
            Carrito
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar