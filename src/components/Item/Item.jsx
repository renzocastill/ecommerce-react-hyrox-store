import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'

function Item({ product }) {

  const { addItem } = useContext(CartContext)

  return (
    <div className="product-card">

      <h3>{product.title}</h3>

      <p>
        Precio: ${product.price}
      </p>

      <p>
        Stock: {product.stock}
      </p>

      <button
        onClick={() => addItem(product)}
      >
        Agregar al carrito
      </button>

<br />

<Link to={`/item/${product.id}`}>
  Ver detalle
</Link>

    </div>
  )
}

export default Item