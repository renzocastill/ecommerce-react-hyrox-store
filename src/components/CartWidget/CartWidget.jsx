import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

function CartWidget() {

  const { cart } = useContext(CartContext)

  return (
    <span>
      🛒 {cart.length}
    </span>
  )
}

export default CartWidget