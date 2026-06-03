import { useParams, Link } from 'react-router-dom'
import { products } from '../../data/products'

function ItemDetailContainer() {

  const { id } = useParams()

  const product = products.find(
    item => item.id === Number(id)
  )

  return (
    <div>

      <h2>Detalle del Producto</h2>

      <h3>{product.title}</h3>

      <p>
        Precio: ${product.price}
      </p>

      <p>
        Stock: {product.stock}
      </p>

      <p>
        Categoría: {product.category}
      </p>

      <Link to="/">
        Volver al catálogo
      </Link>

    </div>
  )
}

export default ItemDetailContainer