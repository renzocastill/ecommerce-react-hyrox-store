import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'

function Cart() {
const {
  cart,
  clearCart,
  removeItem
} = useContext(CartContext)

const total = cart.reduce(
  (acc, product) => acc + product.price,
  0
)

  return (
    <div>
      <h2>Carrito de Compras</h2>

      {
        cart.length === 0
          ? (
            <p>El carrito está vacío</p>
          )
          : (
            <>
              <p>
    Productos en carrito:
    {cart.length}
  </p>

  {
  cart.map((product, index) => (
    <div key={index}>

      <p>
        {product.title} - ${product.price}
      </p>

      <button
        onClick={() =>
          removeItem(product.id)
        }
      >
        Eliminar
      </button>

    </div>
  ))
}
<h3>
  Total: ${total}
</h3>

              <Link to="/checkout">
                Finalizar Compra
              </Link>
            </>
          )
      }

    </div>
  )
}

export default Cart